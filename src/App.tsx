import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Download, Loader2, Lock } from 'lucide-react';
import { WorkspaceLayout } from './components/WorkspaceLayout';
import { BookmarkCanvas } from './components/BookmarkCanvas';
import { THEME_OPTIONS } from './components/BookmarkIllustrations';
import type {
  BookmarkItem,
  BookmarkTopShape,
  HostContext,
  HostTier,
  PaperSize,
  ThemeId,
  ToastNotice,
} from './types/print';
import {
  DEFAULT_HOST_CONTEXT,
  EXPORT_FALLBACK_TIMEOUT_MS,
  PAPER_CONFIGS,
  createExportRequestId,
  exportSvgStream,
  formatBytes,
  hasReceivedHostInit,
  isStandaloneWindow,
  subscribeExportComplete,
  subscribeHostInit,
} from './utils/printBridge';
import { buildStorageKey, usePersistedFormState } from './utils/formStorage';

interface BookmarkFormState extends Record<string, unknown> {
  year: string;
  bookmarks: BookmarkItem[];
  includeBackSide: boolean;
  topShape: BookmarkTopShape;
  showCutLines: boolean;
  showPunchHole: boolean;
  paperSize: PaperSize;
  themeId: ThemeId;
}

const TOOL_SLUG = 'new-year-bookmark-maker';
const FORM_STORAGE_KEY = buildStorageKey(TOOL_SLUG, 1);

const DEFAULT_BOOKMARKS: BookmarkItem[] = [
  {
    id: 'fireworks',
    label: 'Fireworks',
    greeting: 'Read More Stories',
    name: 'From Emma',
  },
  {
    id: 'clock',
    label: 'Clock',
    greeting: 'New Year, New Pages',
    name: 'For Leo',
  },
  {
    id: 'bell',
    label: 'Bell',
    greeting: 'Dream Big, Read Often',
    name: 'From Maya',
  },
  {
    id: 'ornament',
    label: 'Ornament',
    greeting: 'Bright Chapters Ahead',
    name: 'For Oliver',
  },
];

const DEFAULT_FORM_STATE: BookmarkFormState = {
  year: '2027',
  bookmarks: DEFAULT_BOOKMARKS,
  includeBackSide: false,
  topShape: 'chamfered',
  showCutLines: true,
  showPunchHole: true,
  paperSize: 'letter',
  themeId: 'ink-saver',
};

const VALID_THEME_IDS = new Set<ThemeId>(THEME_OPTIONS.map((option) => option.id));
const TOP_SHAPE_OPTIONS: { id: BookmarkTopShape; label: string }[] = [
  { id: 'chamfered', label: 'Chamfered' },
  { id: 'rounded', label: 'Rounded' },
  { id: 'flat', label: 'Flat' },
];
const VALID_TOP_SHAPES = new Set<BookmarkTopShape>(TOP_SHAPE_OPTIONS.map((o) => o.id));

function sanitizeFormState(
  raw: Record<string, unknown>,
  defaults: BookmarkFormState
): BookmarkFormState {
  const year =
    typeof raw.year === 'string' ? raw.year.slice(0, 10) : defaults.year;

  const rawBookmarks = Array.isArray(raw.bookmarks) ? raw.bookmarks : [];
  const bookmarks: BookmarkItem[] = defaults.bookmarks.map((defaultItem, index) => {
    const candidate = rawBookmarks[index];
    if (!candidate || typeof candidate !== 'object') {
      return { ...defaultItem };
    }
    const record = candidate as Record<string, unknown>;
    return {
      id: defaultItem.id,
      label: defaultItem.label,
      greeting:
        typeof record.greeting === 'string'
          ? record.greeting.slice(0, 28)
          : defaultItem.greeting,
      name:
        typeof record.name === 'string'
          ? record.name.slice(0, 24)
          : defaultItem.name,
    };
  });

  const includeBackSide =
    typeof raw.includeBackSide === 'boolean'
      ? raw.includeBackSide
      : defaults.includeBackSide;

  const topShape: BookmarkTopShape =
    typeof raw.topShape === 'string' && VALID_TOP_SHAPES.has(raw.topShape as BookmarkTopShape)
      ? (raw.topShape as BookmarkTopShape)
      : defaults.topShape;

  const showCutLines =
    typeof raw.showCutLines === 'boolean' ? raw.showCutLines : defaults.showCutLines;

  const showPunchHole =
    typeof raw.showPunchHole === 'boolean' ? raw.showPunchHole : defaults.showPunchHole;

  const paperSize: PaperSize =
    raw.paperSize === 'letter' || raw.paperSize === 'a4'
      ? raw.paperSize
      : defaults.paperSize;

  const themeId: ThemeId =
    typeof raw.themeId === 'string' && VALID_THEME_IDS.has(raw.themeId as ThemeId)
      ? (raw.themeId as ThemeId)
      : defaults.themeId;

  return {
    year,
    bookmarks,
    includeBackSide,
    topShape,
    showCutLines,
    showPunchHole,
    paperSize,
    themeId,
  };
}

function toSafeFilename(rawYear: string): string {
  const slug = rawYear
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 16);
  return slug ? `new-year-${slug}-bookmarks.pdf` : `${TOOL_SLUG}.pdf`;
}

export default function App() {
  const [formState, setFormState] = usePersistedFormState(
    FORM_STORAGE_KEY,
    DEFAULT_FORM_STATE,
    sanitizeFormState
  );
  const {
    year,
    bookmarks,
    includeBackSide,
    topShape,
    showCutLines,
    showPunchHole,
    paperSize,
    themeId,
  } = formState;

  const [activeBookmarkIndex, setActiveBookmarkIndex] = useState<number>(0);
  const pageCount = includeBackSide ? 2 : 1;

  const updateFormField = useCallback(
    <K extends keyof BookmarkFormState>(field: K, value: BookmarkFormState[K]) => {
      setFormState((prev) =>
        prev[field] === value ? prev : { ...prev, [field]: value }
      );
    },
    [setFormState]
  );

  const updateBookmarkField = useCallback(
    (index: number, field: 'greeting' | 'name', value: string) => {
      setFormState((prev) => {
        const current = prev.bookmarks[index];
        if (!current || current[field] === value) {
          return prev;
        }
        const nextBookmarks = prev.bookmarks.map((item, i) =>
          i === index ? { ...item, [field]: value } : item
        );
        return { ...prev, bookmarks: nextBookmarks };
      });
    },
    [setFormState]
  );

  const [hostContext, setHostContext] = useState<HostContext>(DEFAULT_HOST_CONTEXT);
  const showDevTierToggle = useMemo(
    () => import.meta.env.DEV && isStandaloneWindow(),
    []
  );
  const [devTierOverride, setDevTierOverride] = useState<HostTier | null>(null);
  const [toast, setToast] = useState<ToastNotice | null>(null);
  const [isExporting, setIsExporting] = useState(false);

  const svgRefs = useRef<(SVGSVGElement | null)[]>([]);
  const toastTimerRef = useRef<number | null>(null);
  const isExportingRef = useRef(false);
  const activeExportRef = useRef<{
    requestId: string;
    filename: string;
    pageCount: number;
    paperLabel: string;
  } | null>(null);
  const exportTimerRef = useRef<number | null>(null);
  const exportRafRef = useRef<number | null>(null);
  const afterPrintCleanupRef = useRef<(() => void) | null>(null);

  const clearExportPending = useCallback(() => {
    if (exportTimerRef.current !== null) {
      window.clearTimeout(exportTimerRef.current);
      exportTimerRef.current = null;
    }
    if (exportRafRef.current !== null) {
      window.cancelAnimationFrame(exportRafRef.current);
      exportRafRef.current = null;
    }
    if (afterPrintCleanupRef.current) {
      afterPrintCleanupRef.current();
      afterPrintCleanupRef.current = null;
    }
  }, []);

  useEffect(() => {
    return subscribeHostInit((incoming) => {
      setHostContext(incoming);
    });
  }, []);

  // Keep ref array trimmed cleanly when pageCount toggles between 1 and 2
  useEffect(() => {
    svgRefs.current.length = pageCount;
  }, [pageCount]);

  useEffect(() => {
    return () => {
      clearExportPending();
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, [clearExportPending]);

  const showToast = useCallback((notice: Omit<ToastNotice, 'id'>) => {
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    setToast({ id: Date.now(), ...notice });
    toastTimerRef.current = window.setTimeout(() => {
      setToast(null);
      toastTimerRef.current = null;
    }, 5500);
  }, []);

  const dismissToast = useCallback(() => {
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
      toastTimerRef.current = null;
    }
    setToast(null);
  }, []);

  const finishExport = useCallback(
    (notice?: Omit<ToastNotice, 'id'>) => {
      clearExportPending();
      activeExportRef.current = null;
      isExportingRef.current = false;
      setIsExporting(false);
      if (notice) {
        showToast(notice);
      }
    },
    [clearExportPending, showToast]
  );

  useEffect(() => {
    return subscribeExportComplete((event) => {
      if (!isExportingRef.current) {
        return;
      }
      const active = activeExportRef.current;
      if (event.requestId && active?.requestId && event.requestId !== active.requestId) {
        return;
      }

      if (event.status === 'error') {
        finishExport({
          tone: 'error',
          title: 'PDF export failed',
          detail:
            event.message ?? 'Unable to generate your vector PDF. Please try again.',
        });
        return;
      }

      if (event.status === 'cancelled') {
        finishExport(
          event.message
            ? {
                tone: 'info',
                title: 'Export cancelled',
                detail: event.message,
              }
            : undefined
        );
        return;
      }

      const pageWord = active?.pageCount === 1 ? 'page' : 'pages';
      finishExport({
        tone: 'success',
        title: 'Vector PDF downloaded',
        detail:
          event.message ??
          (active
            ? `${active.filename} · ${active.pageCount} ${pageWord} · ${active.paperLabel}`
            : 'Your vector PDF is ready.'),
      });
    });
  }, [finishExport]);

  const handleRegisterSvg = useCallback((pageIndex: number, el: SVGSVGElement | null) => {
    svgRefs.current[pageIndex] = el;
  }, []);

  const handleApplyNameToAll = useCallback(() => {
    const currentName = bookmarks[activeBookmarkIndex]?.name ?? '';
    setFormState((prev) => ({
      ...prev,
      bookmarks: prev.bookmarks.map((item) => ({ ...item, name: currentName })),
    }));
    showToast({
      tone: 'info',
      title: 'Applied to all 4 bookmarks',
      detail: currentName.trim()
        ? `Updated all bookmark signatures to "${currentName.trim()}".`
        : 'Cleared the name line on all 4 bookmarks.',
    });
  }, [activeBookmarkIndex, bookmarks, setFormState, showToast]);

  const handleReset = useCallback(() => {
    setFormState({
      ...DEFAULT_FORM_STATE,
      bookmarks: DEFAULT_BOOKMARKS.map((item) => ({ ...item })),
    });
    setActiveBookmarkIndex(0);
    showToast({
      tone: 'info',
      title: 'Workspace reset',
      detail: 'Restored default 2027 bookmark copy, chamfered shape, US Letter, and Ink Saver theme.',
    });
  }, [setFormState, showToast]);

  const paper = PAPER_CONFIGS[paperSize];
  const activeTheme =
    THEME_OPTIONS.find((option) => option.id === themeId) ?? THEME_OPTIONS[0];
  const effectiveTier: HostTier =
    showDevTierToggle && devTierOverride !== null ? devTierOverride : hostContext.tier;
  const showProLock = activeTheme.isPro && effectiveTier === 'free';
  const activeBookmark = bookmarks[activeBookmarkIndex] ?? bookmarks[0];

  const handleExport = () => {
    if (isExportingRef.current) {
      return;
    }

    const requestId = createExportRequestId();
    const filename = toSafeFilename(year);
    const activePaper = paper;
    const isProTheme = activeTheme.isPro;

    isExportingRef.current = true;
    setIsExporting(true);
    activeExportRef.current = {
      requestId,
      filename,
      pageCount,
      paperLabel: activePaper.shortLabel,
    };

    exportRafRef.current = window.requestAnimationFrame(() => {
      exportRafRef.current = window.requestAnimationFrame(() => {
        exportRafRef.current = null;
        if (!isExportingRef.current || activeExportRef.current?.requestId !== requestId) {
          return;
        }

        let result;
        try {
          const activeRefs = svgRefs.current.slice(0, pageCount);
          result = exportSvgStream(activeRefs, {
            pageSize: activePaper.id,
            widthPt: activePaper.widthPt,
            heightPt: activePaper.heightPt,
            filename,
            isProTheme,
            requestId,
          });
        } catch {
          finishExport({
            tone: 'error',
            title: 'PDF export failed',
            detail: 'Unable to serialize vector sheets for export. Please try again.',
          });
          return;
        }

        if (!isExportingRef.current || activeExportRef.current?.requestId !== requestId) {
          return;
        }

        if (result.pageCount === 0) {
          finishExport({
            tone: 'error',
            title: 'No printable vector sheets found',
            detail: 'Unable to serialize SVG stream from the preview stage.',
          });
          return;
        }

        const sizeLabel = formatBytes(result.totalBytes);
        const proFlag = isProTheme ? 'Pro theme' : 'Free theme';
        const pageWord = result.pageCount === 1 ? 'page' : 'pages';

        const shouldUseDevPdfDownload =
          import.meta.env.DEV &&
          (result.mode === 'standalone' ||
            (result.mode === 'iframe' && !hasReceivedHostInit()));

        if (import.meta.env.DEV && shouldUseDevPdfDownload) {
          void (async () => {
            try {
              const { exportDevVectorPdf } = await import('./utils/devPdfExport');
              const pdfResult = await exportDevVectorPdf(result.payload);
              if (!isExportingRef.current || activeExportRef.current?.requestId !== requestId) {
                return;
              }
              finishExport({
                tone: 'success',
                title: 'Vector PDF downloaded',
                detail: `${pdfResult.filename} · ${pdfResult.pageCount} ${pageWord} · ${activePaper.shortLabel} · ${formatBytes(pdfResult.pdfBytes)}`,
              });
            } catch {
              if (!isExportingRef.current || activeExportRef.current?.requestId !== requestId) {
                return;
              }
              finishExport({
                tone: 'error',
                title: 'PDF export failed',
                detail: 'Unable to compile your vector PDF in dev mode. Please try again.',
              });
            }
          })();
          return;
        }

        if (result.mode === 'standalone') {
          const completeStandalone = () => {
            finishExport({
              tone: 'success',
              title: 'Vector SVG stream generated',
              detail: `${result.pageCount} ${pageWord} · ${activePaper.shortLabel} · ${proFlag} · ${sizeLabel}`,
            });
          };

          const handleAfterPrint = () => {
            completeStandalone();
          };
          window.addEventListener('afterprint', handleAfterPrint, { once: true });
          afterPrintCleanupRef.current = () => {
            window.removeEventListener('afterprint', handleAfterPrint);
          };

          if (typeof window.print === 'function') {
            window.print();
          }

          exportTimerRef.current = window.setTimeout(() => {
            completeStandalone();
          }, 500);
          return;
        }

        const bridgeTitle =
          result.mode === 'iframe'
            ? 'Sent to PrintReady host'
            : result.mode === 'android'
              ? 'Sent to Android print bridge'
              : 'Sent to iOS print bridge';

        exportTimerRef.current = window.setTimeout(() => {
          finishExport({
            tone: 'info',
            title: bridgeTitle,
            detail: `${result.pageCount} ${pageWord} · ${activePaper.shortLabel} · ${sizeLabel}`,
          });
        }, EXPORT_FALLBACK_TIMEOUT_MS);
      });
    });
  };

  const headerActions = (
    <>
      <span className="text-xs font-medium text-slate-500 sm:hidden">Paper Size</span>

      <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
        {showDevTierToggle ? (
          <div
            role="group"
            aria-label="Simulate host tier"
            className="inline-flex items-center gap-0.5 p-1 bg-slate-200/70 sm:bg-slate-100 border border-slate-200/90 sm:border-slate-200/80 rounded-xl shrink-0"
          >
            {(['free', 'pro'] as const).map((tierValue) => {
              const active = effectiveTier === tierValue;
              return (
                <button
                  key={tierValue}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setDevTierOverride(tierValue)}
                  className={`min-h-[28px] sm:min-h-[30px] px-2.5 py-1 rounded-lg text-xs font-medium capitalize transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 ${
                    active
                      ? 'bg-white text-slate-900 shadow-[0_1px_2px_rgba(15,23,42,0.08)]'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {tierValue}
                </button>
              );
            })}
          </div>
        ) : null}

        {/* Paper Size Selector (top bar across desktop & mobile) */}
        <div
          role="group"
          aria-label="Paper size"
          className="inline-flex items-center gap-0.5 p-1 bg-slate-200/70 sm:bg-slate-100 border border-slate-200/90 sm:border-slate-200/80 rounded-xl shrink-0"
        >
          {(['letter', 'a4'] as PaperSize[]).map((sizeKey) => {
            const cfg = PAPER_CONFIGS[sizeKey];
            const isSelected = paperSize === sizeKey;
            return (
              <button
                key={sizeKey}
                type="button"
                aria-pressed={isSelected}
                onClick={() => updateFormField('paperSize', sizeKey)}
                className={`min-h-[28px] sm:min-h-[30px] px-2.5 sm:px-3 py-1 rounded-lg text-xs font-medium whitespace-nowrap transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 ${
                  isSelected
                    ? 'bg-white text-slate-900 shadow-[0_1px_2px_rgba(15,23,42,0.08)]'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {cfg.shortLabel}
              </button>
            );
          })}
        </div>
      </div>
    </>
  );

  const primaryAction = (
    <button
      type="button"
      onClick={handleExport}
      disabled={isExporting}
      aria-busy={isExporting}
      className="w-full lg:w-auto lg:min-w-[204px] min-h-[42px] lg:min-h-[40px] px-4 py-2 rounded-xl bg-slate-900 text-white text-sm font-semibold hover:bg-slate-800 active:bg-slate-950 disabled:bg-slate-900/75 disabled:text-white/90 disabled:hover:bg-slate-900/75 disabled:cursor-not-allowed shadow-xs transition-colors inline-flex items-center justify-center gap-2 whitespace-nowrap touch-manipulation cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900"
    >
      {isExporting ? (
        <Loader2 className="w-4 h-4 text-slate-200 shrink-0 animate-spin" aria-hidden="true" />
      ) : showProLock ? (
        <Lock className="w-4 h-4 text-slate-300 shrink-0" aria-hidden="true" />
      ) : (
        <Download className="w-4 h-4 text-slate-200 shrink-0" aria-hidden="true" />
      )}
      <span className="truncate">
        {isExporting ? 'Generating PDF...' : 'Download Vector PDF'}
      </span>
    </button>
  );

  const controls = (
    <>
      {/* 1. Bookmark Content */}
      <section aria-labelledby="section-content" className="space-y-4">
        <div className="flex items-center justify-between gap-2">
          <h2 id="section-content" className="text-xs font-semibold text-slate-900">
            1. Bookmark Content
          </h2>
          <button
            type="button"
            onClick={handleReset}
            className="text-xs font-medium text-slate-400 hover:text-slate-900 transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 rounded px-1 py-0.5"
          >
            Reset
          </button>
        </div>

        {/* Shared New Year Stamp */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between gap-2">
            <label htmlFor="bookmark-year" className="text-xs font-medium text-slate-700">
              Year Stamp (All 4 Bookmarks)
            </label>
            <span className="text-[11px] text-slate-400 font-mono font-tabular">
              {year.length}/10
            </span>
          </div>
          <input
            id="bookmark-year"
            type="text"
            value={year}
            maxLength={10}
            onChange={(e) => updateFormField('year', e.target.value)}
            placeholder="2027"
            className="w-full min-h-[40px] px-3 py-2 text-base lg:text-sm text-slate-900 bg-slate-50/70 border border-slate-300 rounded-xl placeholder:text-slate-400 hover:border-slate-400 focus:bg-white focus:border-slate-900 focus:ring-2 focus:ring-slate-900/10 focus:outline-none transition-colors font-tabular"
          />
        </div>

        {/* Per-Bookmark Selector Tabs */}
        <div className="space-y-2.5 pt-1">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-medium text-slate-700">
              Edit Individual Bookmark
            </span>
            <span className="text-[11px] text-slate-500 font-tabular">
              #{activeBookmarkIndex + 1} of 4 · {activeBookmark.label}
            </span>
          </div>

          <div
            role="tablist"
            aria-label="Select bookmark to edit"
            className="grid grid-cols-4 gap-1 p-1 bg-slate-100 border border-slate-200/80 rounded-xl"
          >
            {bookmarks.map((item, idx) => {
              const isSelected = activeBookmarkIndex === idx;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveBookmarkIndex(idx)}
                  className={`min-h-[34px] px-1.5 py-1.5 rounded-lg text-[11px] font-medium whitespace-nowrap truncate transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 ${
                    isSelected
                      ? 'bg-white text-slate-900 shadow-[0_1px_2px_rgba(15,23,42,0.08)]'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {idx + 1}. {item.label}
                </button>
              );
            })}
          </div>

          {/* Greeting / Short Phrase Input */}
          <div className="space-y-1.5 pt-0.5">
            <div className="flex items-center justify-between gap-2">
              <label htmlFor="bookmark-greeting" className="text-xs font-medium text-slate-700">
                Greeting or Reading Phrase
              </label>
              <span className="text-[11px] text-slate-400 font-mono font-tabular">
                {activeBookmark.greeting.length}/28
              </span>
            </div>
            <input
              id="bookmark-greeting"
              type="text"
              value={activeBookmark.greeting}
              maxLength={28}
              onChange={(e) =>
                updateBookmarkField(activeBookmarkIndex, 'greeting', e.target.value)
              }
              placeholder="Read More Stories"
              className="w-full min-h-[40px] px-3 py-2 text-base lg:text-sm text-slate-900 bg-slate-50/70 border border-slate-300 rounded-xl placeholder:text-slate-400 hover:border-slate-400 focus:bg-white focus:border-slate-900 focus:ring-2 focus:ring-slate-900/10 focus:outline-none transition-colors"
            />
          </div>

          {/* Name / Signature Input */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between gap-2">
              <label htmlFor="bookmark-name" className="text-xs font-medium text-slate-700">
                Name or Signature (Optional)
              </label>
              <span className="text-[11px] text-slate-400 font-mono font-tabular">
                {activeBookmark.name.length}/24
              </span>
            </div>
            <input
              id="bookmark-name"
              type="text"
              value={activeBookmark.name}
              maxLength={24}
              onChange={(e) =>
                updateBookmarkField(activeBookmarkIndex, 'name', e.target.value)
              }
              placeholder="From Emma"
              className="w-full min-h-[40px] px-3 py-2 text-base lg:text-sm text-slate-900 bg-slate-50/70 border border-slate-300 rounded-xl placeholder:text-slate-400 hover:border-slate-400 focus:bg-white focus:border-slate-900 focus:ring-2 focus:ring-slate-900/10 focus:outline-none transition-colors"
            />
            <div className="flex justify-end">
              <button
                type="button"
                onClick={handleApplyNameToAll}
                className="text-[11px] font-medium text-slate-600 hover:text-slate-900 underline underline-offset-2 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 rounded px-1 py-0.5"
              >
                Apply this name to all 4 bookmarks
              </button>
            </div>
          </div>
        </div>

        {/* Optional Page 2 Reading Log Backs */}
        <label className="flex items-start gap-3 p-3 rounded-xl border border-slate-200 bg-slate-50/60 hover:bg-slate-50 transition-colors cursor-pointer">
          <input
            type="checkbox"
            checked={includeBackSide}
            onChange={(e) => updateFormField('includeBackSide', e.target.checked)}
            className="mt-0.5 h-4 w-4 rounded border-slate-300 accent-slate-900 cursor-pointer shrink-0"
          />
          <span className="min-w-0">
            <span className="block text-xs font-semibold text-slate-900 leading-snug">
              Include Page 2: Reading Log Backs
            </span>
            <span className="block mt-0.5 text-[11px] text-slate-500 leading-snug">
              Adds a mirrored 6-book reading tracker &amp; star rating sheet for double-sided printing.
            </span>
          </span>
        </label>
      </section>

      <div className="border-t border-slate-100" />

      {/* 2. Shape & Cut Guides */}
      <section aria-labelledby="section-shape" className="space-y-3.5">
        <div className="flex items-center justify-between gap-2">
          <h2 id="section-shape" className="text-xs font-semibold text-slate-900">
            2. Shape &amp; Cut Guides
          </h2>
          <span className="text-[11px] text-slate-500 font-tabular">
            4 per sheet
          </span>
        </div>

        <div className="space-y-1.5">
          <span className="text-xs font-medium text-slate-700 block">
            Bookmark Top Shape
          </span>
          <div
            role="group"
            aria-label="Bookmark top shape"
            className="grid grid-cols-3 gap-1 p-1 bg-slate-100 border border-slate-200/80 rounded-xl"
          >
            {TOP_SHAPE_OPTIONS.map((opt) => {
              const isSelected = topShape === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => updateFormField('topShape', opt.id)}
                  className={`min-h-[34px] px-2 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 ${
                    isSelected
                      ? 'bg-white text-slate-900 shadow-[0_1px_2px_rgba(15,23,42,0.08)]'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2.5">
          <label className="flex items-center gap-2.5 p-2.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50/70 transition-colors cursor-pointer">
            <input
              type="checkbox"
              checked={showCutLines}
              onChange={(e) => updateFormField('showCutLines', e.target.checked)}
              className="h-4 w-4 rounded border-slate-300 accent-slate-900 cursor-pointer shrink-0"
            />
            <span className="text-xs font-medium text-slate-800 leading-tight">
              Dashed Cut Lines
            </span>
          </label>

          <label className="flex items-center gap-2.5 p-2.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50/70 transition-colors cursor-pointer">
            <input
              type="checkbox"
              checked={showPunchHole}
              onChange={(e) => updateFormField('showPunchHole', e.target.checked)}
              className="h-4 w-4 rounded border-slate-300 accent-slate-900 cursor-pointer shrink-0"
            />
            <span className="text-xs font-medium text-slate-800 leading-tight">
              Ribbon Punch Hole
            </span>
          </label>
        </div>
      </section>

      <div className="border-t border-slate-100" />

      {/* 3. Print Themes */}
      <section aria-labelledby="section-theme" className="space-y-3">
        <div className="flex items-center justify-between gap-2">
          <h2 id="section-theme" className="text-xs font-semibold text-slate-900">
            3. Print Themes
          </h2>
          <span className="text-[11px] text-slate-500 whitespace-nowrap">
            Live preview
          </span>
        </div>

        <div role="radiogroup" aria-label="Print theme" className="space-y-2.5">
          {THEME_OPTIONS.map((option) => {
            const isSelected = themeId === option.id;
            return (
              <button
                key={option.id}
                type="button"
                role="radio"
                aria-checked={isSelected}
                onClick={() => updateFormField('themeId', option.id)}
                className={`w-full p-3 rounded-xl border-2 text-left transition-colors flex items-center gap-3 cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 ${
                  isSelected
                    ? 'border-slate-900 bg-slate-50/90 shadow-[0_1px_2px_rgba(15,23,42,0.06)]'
                    : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50/50'
                }`}
              >
                {/* Left Swatch Preview Tile */}
                <div
                  className="w-10 h-10 rounded-lg border border-slate-200 bg-white flex items-center justify-center shrink-0"
                  aria-hidden="true"
                >
                  <div className="flex items-center gap-1">
                    {option.swatchClasses.map((bgClass, idx) => (
                      <span
                        key={idx}
                        className={`w-2 h-5 rounded-xs border border-slate-900/10 block ${bgClass}`}
                      />
                    ))}
                  </div>
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2 text-xs">
                    <span className="font-semibold text-slate-900 whitespace-nowrap">
                      {option.name}
                    </span>
                    <span aria-hidden="true" className="text-slate-300">
                      ·
                    </span>
                    <span
                      className={`text-[11px] font-medium whitespace-nowrap ${
                        option.isPro ? 'text-slate-700' : 'text-slate-500'
                      }`}
                    >
                      {option.isPro ? 'Pro' : 'Free'}
                    </span>
                  </div>
                  <p className="mt-0.5 text-[11px] text-slate-500 leading-snug">
                    {option.description}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </section>
    </>
  );

  const proNotice = showProLock ? (
    <div className="bg-amber-50/90 border-b border-amber-200/90 px-4 sm:px-6 py-2 flex items-center gap-2 text-xs text-amber-950">
      <Lock className="w-3.5 h-3.5 text-amber-700 shrink-0" aria-hidden="true" />
      <p className="leading-snug min-w-0">
        <span className="font-semibold">Pro Theme</span>
        <span aria-hidden="true" className="mx-1.5 text-amber-400">
          ·
        </span>
        <span>Free to preview, Pro required to download.</span>
      </p>
    </div>
  ) : undefined;

  const printGuide = (
    <section
      aria-labelledby="print-guide-heading"
      className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 text-xs text-slate-600"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-3 border-b border-slate-100">
        <h2 id="print-guide-heading" className="text-sm font-semibold text-slate-900">
          Print &amp; Paper Guide
        </h2>
        <span className="text-[11px] text-slate-500 font-tabular">
          Recommended · 65–110 lb (176–300 gsm) cardstock
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 leading-relaxed">
        <div>
          <strong className="text-slate-900 font-semibold block mb-0.5">
            1. Print at 100% / Actual Size
          </strong>
          Disable &ldquo;Fit to Page&rdquo; or &ldquo;Shrink to Fit&rdquo; in your PDF viewer so
          all four bookmark strips keep exact proportions inside the 36 pt safe margins.
        </div>
        <div>
          <strong className="text-slate-900 font-semibold block mb-0.5">
            2. Cut, Punch &amp; Add a Tassel
          </strong>
          Trim cleanly along the dashed cut lines, punch the centered circle with a standard
          1/4 in hole punch, and loop in ribbon, twine, or a handmade yarn tassel.
        </div>
        <div>
          <strong className="text-slate-900 font-semibold block mb-0.5">
            3. Optional Double-Sided Backs
          </strong>
          When Page 2 Reading Log Backs are enabled, print double-sided flipping on the long edge
          so each mirrored reading tracker aligns neatly behind its front bookmark.
        </div>
      </div>
    </section>
  );

  return (
    <WorkspaceLayout
      toolTitle="New Year Bookmark Maker"
      toolSubtitle="Customize year, greetings, names, cut shapes & themes"
      paper={paper}
      pageCount={pageCount}
      controls={controls}
      headerActions={headerActions}
      primaryAction={primaryAction}
      proNotice={proNotice}
      printGuide={printGuide}
      toast={toast}
      onDismissToast={dismissToast}
      renderPreview={(sheetWidthClass) => (
        <BookmarkCanvas
          year={year}
          bookmarks={bookmarks}
          includeBackSide={includeBackSide}
          topShape={topShape}
          showCutLines={showCutLines}
          showPunchHole={showPunchHole}
          paper={paper}
          themeId={themeId}
          hostTier={effectiveTier}
          sheetWidthClass={sheetWidthClass}
          onRegisterSvg={handleRegisterSvg}
        />
      )}
    />
  );
}

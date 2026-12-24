import React from 'react';
import type {
  BookmarkItem,
  BookmarkTopShape,
  HostTier,
  PaperConfig,
  ThemeId,
} from '../types/print';
import {
  BookStackMotif,
  BookmarkHeroMotif,
  MiniOpenBookIcon,
  THEME_OPTIONS,
  THEME_PALETTES,
  buildBookmarkPath,
  buildFivePointStar,
} from './BookmarkIllustrations';

export interface BookmarkCanvasProps {
  year: string;
  bookmarks: BookmarkItem[];
  includeBackSide: boolean;
  topShape: BookmarkTopShape;
  showCutLines: boolean;
  showPunchHole: boolean;
  paper: PaperConfig;
  themeId: ThemeId;
  hostTier?: HostTier;
  sheetWidthClass?: string;
  onRegisterSvg: (pageIndex: number, el: SVGSVGElement | null) => void;
}

function clampText(text: string, maxChars: number): string {
  const cleaned = text.trim();
  if (cleaned.length <= maxChars) {
    return cleaned;
  }
  return `${cleaned.slice(0, maxChars - 1).trimEnd()}…`;
}

/**
 * Wraps a short bookmark greeting into 1 or 2 balanced lines for crisp SVG layout.
 */
function wrapGreetingLines(raw: string, maxPerLine = 14): string[] {
  const text = raw.trim();
  if (!text) {
    return [];
  }
  if (text.length <= maxPerLine) {
    return [text];
  }

  const words = text.split(/\s+/);
  if (words.length === 1) {
    return [text.slice(0, maxPerLine), clampText(text.slice(maxPerLine), maxPerLine)];
  }

  let bestSplit = 1;
  let bestDiff = Number.POSITIVE_INFINITY;
  for (let i = 1; i < words.length; i++) {
    const first = words.slice(0, i).join(' ');
    const second = words.slice(i).join(' ');
    const diff = Math.abs(first.length - second.length);
    if (first.length <= maxPerLine + 2 && second.length <= maxPerLine + 2 && diff < bestDiff) {
      bestDiff = diff;
      bestSplit = i;
    }
  }

  const line1 = clampText(words.slice(0, bestSplit).join(' '), maxPerLine + 2);
  const line2 = clampText(words.slice(bestSplit).join(' '), maxPerLine + 2);
  return line2 ? [line1, line2] : [line1];
}

export function BookmarkCanvas({
  year,
  bookmarks,
  includeBackSide,
  topShape,
  showCutLines,
  showPunchHole,
  paper,
  themeId,
  hostTier = 'free',
  sheetWidthClass = 'sheet-fit-letter',
  onRegisterSvg,
}: BookmarkCanvasProps) {
  const palette = THEME_PALETTES[themeId];
  const activeTheme =
    THEME_OPTIONS.find((option) => option.id === themeId) ?? THEME_OPTIONS[0];
  const showFreeWatermark = hostTier !== 'pro' && !activeTheme.isPro;

  const { widthPt, heightPt, marginPt } = paper;
  const innerX = marginPt;
  const innerY = marginPt;
  const innerW = widthPt - marginPt * 2;
  const innerH = heightPt - marginPt * 2;
  const centerX = widthPt / 2;

  const footerReserve = 24;
  const gap = 12;
  const cardW = (innerW - gap * 3) / 4;
  const scale = cardW / 126;
  const cardH = Math.min(innerH - footerReserve - 8, Math.round(cardW * 5.15));
  const cardsTopY = innerY + Math.round((innerH - footerReserve - cardH) / 2);
  const footerY = innerY + innerH - 6;

  const pageCount = includeBackSide ? 2 : 1;
  const displayYear = clampText(year || '2027', 10);
  const yearFontSize =
    displayYear.length <= 4 ? 22 * scale : displayYear.length <= 6 ? 17.5 * scale : 13.5 * scale;

  const outerCutPath = buildBookmarkPath(cardW, cardH, topShape, 0);
  const innerPanelPath = buildBookmarkPath(cardW, cardH, topShape, 4.5 * scale);
  const innerHairlinePath = buildBookmarkPath(cardW, cardH, topShape, 8.5 * scale);

  const aspectClass =
    paper.id === 'a4' ? 'aspect-[595.28/841.89]' : 'aspect-[612/792]';

  // Mirrored bookmark order for duplex long-edge alignment on Page 2
  const backBookmarks = [...bookmarks].reverse();
  const readingLogRows = [1, 2, 3, 4, 5, 6];

  const renderFooter = (pageNumber: number, leftNote: string) => (
    <g>
      <text
        x={innerX}
        y={footerY}
        fill={palette.footerMutedFill}
        fontFamily={palette.metaFont}
        fontSize={7.8}
        textAnchor="start"
        dominantBaseline="alphabetic"
      >
        {leftNote}
      </text>

      {showFreeWatermark ? (
        <text
          x={centerX}
          y={footerY}
          fill="#999999"
          fontFamily={palette.bodyFont}
          fontSize={8}
          fontWeight={400}
          letterSpacing={0.4}
          textAnchor="middle"
          dominantBaseline="alphabetic"
        >
          PrintReadyTool.com
        </text>
      ) : null}

      <text
        x={innerX + innerW}
        y={footerY}
        fill={palette.footerHeadingFill}
        fontFamily={palette.metaFont}
        fontSize={7.8}
        fontWeight={700}
        textAnchor="end"
        dominantBaseline="alphabetic"
      >
        {pageCount > 1
          ? `Page ${pageNumber} of ${pageCount}`
          : `${paper.shortLabel} · 4 Bookmarks`}
      </text>
    </g>
  );

  return (
    <>
      {/* Page 1: 4 Front New Year Bookmarks */}
      <div
        key={`${paper.id}-page-1`}
        className={`print-sheet-frame mx-auto shrink-0 overflow-hidden ${aspectClass} ${sheetWidthClass} bg-white shadow-[0_12px_32px_rgba(15,23,42,0.12),0_2px_6px_rgba(15,23,42,0.06)] ring-1 ring-slate-900/8`}
      >
        <svg
          ref={(el) => onRegisterSvg(0, el)}
          xmlns="http://www.w3.org/2000/svg"
          width={widthPt}
          height={heightPt}
          viewBox={`0 0 ${widthPt} ${heightPt}`}
          preserveAspectRatio="xMidYMid meet"
          className="w-full h-auto block"
          role="img"
          aria-label={`New Year ${displayYear} Bookmarks - Page 1 of ${pageCount}`}
        >
          {/* Full-bleed flat paper background */}
          <rect x={0} y={0} width={widthPt} height={heightPt} fill={palette.sheetBg} />

          {/* 4 Side-by-Side Vertical Bookmarks */}
          {bookmarks.map((bookmark, idx) => {
            const x = innerX + idx * (cardW + gap);
            const y = cardsTopY;
            const cx = cardW / 2;
            const colors = palette.cards[bookmark.id];
            const greetingLines = wrapGreetingLines(bookmark.greeting, 15);
            const cleanName = clampText(bookmark.name, 24);
            const hasName = cleanName.length > 0;
            const hasGreeting = greetingLines.length > 0;

            const plaqueX = 12 * scale;
            const plaqueW = cardW - 24 * scale;
            const plaqueY = 376 * scale;
            const plaqueH = 98 * scale;

            return (
              <g key={bookmark.id} transform={`translate(${x.toFixed(2)}, ${y.toFixed(2)})`}>
                {/* Optional dashed outer cutting silhouette */}
                {showCutLines ? (
                  <path
                    d={outerCutPath}
                    fill="none"
                    stroke={palette.cutLineStroke}
                    strokeWidth={0.95}
                    strokeDasharray="4.5 3"
                  />
                ) : null}

                {/* Inner filled bookmark artwork panel */}
                <path
                  d={innerPanelPath}
                  fill={colors.panelFill}
                  stroke={colors.panelStroke}
                  strokeWidth={palette.isLineArt ? 1.1 : 0.9}
                />

                {/* Subtle hairline inner decorative border */}
                <path
                  d={innerHairlinePath}
                  fill="none"
                  stroke={colors.innerBorderStroke}
                  strokeWidth={0.65}
                />

                {/* Optional top ribbon punch hole */}
                {showPunchHole ? (
                  <g>
                    <circle
                      cx={cx}
                      cy={24 * scale}
                      r={6.2 * scale}
                      fill={palette.holeFill}
                      stroke={palette.holeStroke}
                      strokeWidth={0.95}
                    />
                    <circle
                      cx={cx}
                      cy={24 * scale}
                      r={8.4 * scale}
                      fill="none"
                      stroke={colors.innerBorderStroke}
                      strokeWidth={0.55}
                    />
                  </g>
                ) : null}

                {/* Top New Year Kicker & Bold Year */}
                <text
                  x={cx}
                  y={58 * scale}
                  fill={colors.headingFill}
                  fontFamily={palette.bodyFont}
                  fontSize={6.5 * scale}
                  fontWeight={700}
                  letterSpacing={1.2}
                  textAnchor="middle"
                  dominantBaseline="alphabetic"
                >
                  HAPPY NEW YEAR
                </text>

                <text
                  x={cx}
                  y={85 * scale}
                  fill={colors.headingFill}
                  fontFamily={palette.titleFont}
                  fontSize={yearFontSize}
                  fontWeight={700}
                  letterSpacing={0.8}
                  textAnchor="middle"
                  dominantBaseline="alphabetic"
                >
                  {displayYear}
                </text>

                {/* Minimalist accent divider under Year */}
                <line
                  x1={cx - 28 * scale}
                  y1={96 * scale}
                  x2={cx - 6 * scale}
                  y2={96 * scale}
                  stroke={colors.accentPrimary}
                  strokeWidth={0.9 * scale}
                />
                <circle
                  cx={cx}
                  cy={96 * scale}
                  r={2 * scale}
                  fill={colors.accentPrimary}
                />
                <line
                  x1={cx + 6 * scale}
                  y1={96 * scale}
                  x2={cx + 28 * scale}
                  y2={96 * scale}
                  stroke={colors.accentPrimary}
                  strokeWidth={0.9 * scale}
                />

                {/* Hero Western New Year Vector Illustration */}
                <BookmarkHeroMotif
                  motifId={bookmark.id}
                  cx={cx}
                  centerY={232 * scale}
                  scale={scale}
                  colors={colors}
                  isLineArt={palette.isLineArt}
                />

                {/* Greeting & Personalized Name Plaque */}
                {hasGreeting || hasName ? (
                  <g>
                    <rect
                      x={plaqueX}
                      y={plaqueY}
                      width={plaqueW}
                      height={plaqueH}
                      rx={8 * scale}
                      fill={colors.plaqueFill}
                      stroke={colors.plaqueStroke}
                      strokeWidth={1 * scale}
                    />

                    {/* Greeting lines */}
                    {hasGreeting ? (
                      greetingLines.length === 1 ? (
                        <text
                          x={cx}
                          y={hasName ? plaqueY + 34 * scale : plaqueY + 53 * scale}
                          fill={colors.plaqueTitleFill}
                          fontFamily={palette.titleFont}
                          fontSize={10.4 * scale}
                          fontWeight={700}
                          textAnchor="middle"
                          dominantBaseline="alphabetic"
                        >
                          {greetingLines[0]}
                        </text>
                      ) : (
                        <>
                          <text
                            x={cx}
                            y={hasName ? plaqueY + 26 * scale : plaqueY + 44 * scale}
                            fill={colors.plaqueTitleFill}
                            fontFamily={palette.titleFont}
                            fontSize={10 * scale}
                            fontWeight={700}
                            textAnchor="middle"
                            dominantBaseline="alphabetic"
                          >
                            {greetingLines[0]}
                          </text>
                          <text
                            x={cx}
                            y={hasName ? plaqueY + 41 * scale : plaqueY + 60 * scale}
                            fill={colors.plaqueTitleFill}
                            fontFamily={palette.titleFont}
                            fontSize={10 * scale}
                            fontWeight={700}
                            textAnchor="middle"
                            dominantBaseline="alphabetic"
                          >
                            {greetingLines[1]}
                          </text>
                        </>
                      )
                    ) : null}

                    {/* Thin divider between greeting and signature */}
                    {hasGreeting && hasName ? (
                      <line
                        x1={cx - 22 * scale}
                        y1={plaqueY + 57 * scale}
                        x2={cx + 22 * scale}
                        y2={plaqueY + 57 * scale}
                        stroke={colors.plaqueStroke}
                        strokeWidth={0.7 * scale}
                      />
                    ) : null}

                    {/* Personalized Name / Signature */}
                    {hasName ? (
                      <text
                        x={cx}
                        y={hasGreeting ? plaqueY + 78 * scale : plaqueY + 53 * scale}
                        fill={colors.plaqueNameFill}
                        fontFamily={palette.bodyFont}
                        fontSize={9.2 * scale}
                        fontWeight={600}
                        textAnchor="middle"
                        dominantBaseline="alphabetic"
                      >
                        {cleanName}
                      </text>
                    ) : null}
                  </g>
                ) : null}

                {/* Signature Cozy 3-Book Stack at Bookmark Base */}
                <BookStackMotif
                  cx={cx}
                  baseY={cardH - 34 * scale}
                  scale={scale}
                  colors={colors}
                  isLineArt={palette.isLineArt}
                />
              </g>
            );
          })}

          {renderFooter(
            1,
            showCutLines
              ? 'Front · Trim along dashed lines'
              : 'Front · 4 Custom New Year Bookmarks'
          )}
        </svg>
      </div>

      {/* Optional Page 2: Printable Reading-Log Backs (Mirrored for Duplex Printing) */}
      {includeBackSide ? (
        <div
          key={`${paper.id}-page-2`}
          className={`print-sheet-frame mx-auto shrink-0 overflow-hidden ${aspectClass} ${sheetWidthClass} bg-white shadow-[0_12px_32px_rgba(15,23,42,0.12),0_2px_6px_rgba(15,23,42,0.06)] ring-1 ring-slate-900/8`}
        >
          <svg
            ref={(el) => onRegisterSvg(1, el)}
            xmlns="http://www.w3.org/2000/svg"
            width={widthPt}
            height={heightPt}
            viewBox={`0 0 ${widthPt} ${heightPt}`}
            preserveAspectRatio="xMidYMid meet"
            className="w-full h-auto block"
            role="img"
            aria-label={`New Year ${displayYear} Bookmark Reading Log Backs - Page 2 of 2`}
          >
            {/* Full-bleed flat paper background */}
            <rect x={0} y={0} width={widthPt} height={heightPt} fill={palette.sheetBg} />

            {backBookmarks.map((bookmark, idx) => {
              const x = innerX + idx * (cardW + gap);
              const y = cardsTopY;
              const cx = cardW / 2;
              const cleanName = clampText(bookmark.name, 22);
              const padX = 14 * scale;
              const lineW = cardW - padX * 2;
              const startRowY = 158 * scale;
              const rowStep = 66 * scale;

              return (
                <g
                  key={`back-${bookmark.id}`}
                  transform={`translate(${x.toFixed(2)}, ${y.toFixed(2)})`}
                >
                  {/* Optional dashed outer cut line */}
                  {showCutLines ? (
                    <path
                      d={outerCutPath}
                      fill="none"
                      stroke={palette.cutLineStroke}
                      strokeWidth={0.95}
                      strokeDasharray="4.5 3"
                    />
                  ) : null}

                  {/* Clean light writing-friendly back panel */}
                  <path
                    d={innerPanelPath}
                    fill="#FFFFFF"
                    stroke={palette.backBorderStroke}
                    strokeWidth={1.1}
                  />

                  <path
                    d={innerHairlinePath}
                    fill="none"
                    stroke={palette.backLineStroke}
                    strokeWidth={0.55}
                  />

                  {/* Matching top ribbon punch hole */}
                  {showPunchHole ? (
                    <circle
                      cx={cx}
                      cy={24 * scale}
                      r={6.2 * scale}
                      fill={palette.holeFill}
                      stroke={palette.holeStroke}
                      strokeWidth={0.95}
                    />
                  ) : null}

                  {/* Back Side Header */}
                  <text
                    x={cx}
                    y={56 * scale}
                    fill={palette.backMutedFill}
                    fontFamily={palette.bodyFont}
                    fontSize={6.5 * scale}
                    fontWeight={700}
                    letterSpacing={1.1}
                    textAnchor="middle"
                    dominantBaseline="alphabetic"
                  >
                    READING LOG
                  </text>
                  <text
                    x={cx}
                    y={78 * scale}
                    fill={palette.backHeadingFill}
                    fontFamily={palette.titleFont}
                    fontSize={16.5 * scale}
                    fontWeight={700}
                    textAnchor="middle"
                    dominantBaseline="alphabetic"
                  >
                    {displayYear}
                  </text>

                  {/* Owner Identification Block */}
                  <text
                    x={cx}
                    y={104 * scale}
                    fill={palette.backMutedFill}
                    fontFamily={palette.bodyFont}
                    fontSize={6 * scale}
                    fontWeight={700}
                    letterSpacing={0.8}
                    textAnchor="middle"
                    dominantBaseline="alphabetic"
                  >
                    THIS BOOK BELONGS TO
                  </text>

                  {cleanName ? (
                    <text
                      x={cx}
                      y={122 * scale}
                      fill={palette.backHeadingFill}
                      fontFamily={palette.titleFont}
                      fontSize={9.5 * scale}
                      fontWeight={600}
                      textAnchor="middle"
                      dominantBaseline="alphabetic"
                    >
                      {cleanName}
                    </text>
                  ) : null}

                  <line
                    x1={padX}
                    y1={128 * scale}
                    x2={padX + lineW}
                    y2={128 * scale}
                    stroke={palette.backBorderStroke}
                    strokeWidth={0.85 * scale}
                  />

                  {/* Column caption for books */}
                  <text
                    x={padX}
                    y={146 * scale}
                    fill={palette.backMutedFill}
                    fontFamily={palette.bodyFont}
                    fontSize={6.2 * scale}
                    fontWeight={700}
                    letterSpacing={0.6}
                    textAnchor="start"
                    dominantBaseline="alphabetic"
                  >
                    BOOKS FINISHED
                  </text>

                  {/* 6 Reading Log Entries with 5 Color-In Rating Stars */}
                  {readingLogRows.map((rowNum, rowIndex) => {
                    const ry = startRowY + rowIndex * rowStep;
                    const starSpacing = 14.5 * scale;
                    const firstStarX = cx - starSpacing * 2;
                    return (
                      <g key={rowNum}>
                        <text
                          x={padX}
                          y={ry + 11 * scale}
                          fill={palette.backMutedFill}
                          fontFamily={palette.metaFont}
                          fontSize={7 * scale}
                          fontWeight={700}
                          dominantBaseline="alphabetic"
                        >
                          {`${rowNum}.`}
                        </text>
                        {/* Title writing line */}
                        <line
                          x1={padX + 13 * scale}
                          y1={ry + 12 * scale}
                          x2={padX + lineW}
                          y2={ry + 12 * scale}
                          stroke={palette.backLineStroke}
                          strokeWidth={0.8 * scale}
                        />
                        {/* Secondary author/note line */}
                        <line
                          x1={padX}
                          y1={ry + 28 * scale}
                          x2={padX + lineW}
                          y2={ry + 28 * scale}
                          stroke={palette.backLineStroke}
                          strokeWidth={0.65 * scale}
                          strokeDasharray={`${2 * scale} ${2 * scale}`}
                        />

                        {/* 5 Star Rating Outlines */}
                        {[0, 1, 2, 3, 4].map((starIdx) => (
                          <polygon
                            key={starIdx}
                            points={buildFivePointStar(
                              firstStarX + starIdx * starSpacing,
                              ry + 43 * scale,
                              5 * scale,
                              2.2 * scale
                            )}
                            fill="#FFFFFF"
                            stroke={palette.backStarStroke}
                            strokeWidth={0.85 * scale}
                            strokeLinejoin="round"
                          />
                        ))}
                      </g>
                    );
                  })}

                  {/* Bottom miniature open book icon */}
                  <line
                    x1={padX + 6 * scale}
                    y1={cardH - 34 * scale}
                    x2={cx - 20 * scale}
                    y2={cardH - 34 * scale}
                    stroke={palette.backLineStroke}
                    strokeWidth={0.75 * scale}
                  />
                  <MiniOpenBookIcon
                    cx={cx}
                    cy={cardH - 34 * scale}
                    scale={scale}
                    stroke={palette.backBorderStroke}
                  />
                  <line
                    x1={cx + 20 * scale}
                    y1={cardH - 34 * scale}
                    x2={padX + lineW - 6 * scale}
                    y2={cardH - 34 * scale}
                    stroke={palette.backLineStroke}
                    strokeWidth={0.75 * scale}
                  />
                </g>
              );
            })}

            {renderFooter(2, 'Back · Reading Log (Mirrored for Duplex Printing)')}
          </svg>
        </div>
      ) : null}
    </>
  );
}

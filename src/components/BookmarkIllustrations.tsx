import React from 'react';
import type {
  BookmarkMotifId,
  BookmarkTopShape,
  ThemeId,
  ThemeOption,
} from '../types/print';

export const THEME_OPTIONS: ThemeOption[] = [
  {
    id: 'ink-saver',
    name: 'Ink Saver',
    description: 'Crisp black & white line art, coloring-ready',
    isPro: false,
    swatchClasses: ['bg-[#FFFFFF]', 'bg-[#1E293B]', 'bg-[#94A3B8]'],
  },
  {
    id: 'midnight-gala',
    name: 'Midnight Gala',
    description: 'Rich 4-color night skies with warm gold art',
    isPro: true,
    swatchClasses: ['bg-[#1B3B6F]', 'bg-[#5B3A70]', 'bg-[#E5B84B]'],
  },
  {
    id: 'champagne-serif',
    name: 'Champagne Serif',
    description: 'Warm ivory paper, gold rules & classic serif',
    isPro: true,
    swatchClasses: ['bg-[#FAF6EE]', 'bg-[#1E2F4D]', 'bg-[#B8924A]'],
  },
  {
    id: 'winter-confetti',
    name: 'Winter Confetti',
    description: 'Bright frost blue, berry, teal & marigold',
    isPro: true,
    swatchClasses: ['bg-[#3B82B6]', 'bg-[#C84B6B]', 'bg-[#E09F3E]'],
  },
];

export interface CardColorSet {
  panelFill: string;
  panelStroke: string;
  innerBorderStroke: string;
  headingFill: string;
  accentPrimary: string;
  accentSecondary: string;
  accentHighlight: string;
  plaqueFill: string;
  plaqueStroke: string;
  plaqueTitleFill: string;
  plaqueNameFill: string;
  bookColors: [string, string, string];
  bookPageFill: string;
  bookStroke: string;
  sparkleFill: string;
  ribbonFill: string;
  ribbonAccent: string;
}

export interface BookmarkThemePalette {
  id: ThemeId;
  sheetBg: string;
  cutLineStroke: string;
  holeFill: string;
  holeStroke: string;
  footerMutedFill: string;
  footerHeadingFill: string;
  titleFont: string;
  bodyFont: string;
  metaFont: string;
  isLineArt: boolean;
  backBorderStroke: string;
  backAccentFill: string;
  backHeadingFill: string;
  backMutedFill: string;
  backLineStroke: string;
  backStarStroke: string;
  cards: Record<BookmarkMotifId, CardColorSet>;
}

const INK_SAVER_CARD: CardColorSet = {
  panelFill: '#FFFFFF',
  panelStroke: '#1E293B',
  innerBorderStroke: '#CBD5E1',
  headingFill: '#0F172A',
  accentPrimary: '#1E293B',
  accentSecondary: '#475569',
  accentHighlight: '#FFFFFF',
  plaqueFill: '#FFFFFF',
  plaqueStroke: '#1E293B',
  plaqueTitleFill: '#0F172A',
  plaqueNameFill: '#334155',
  bookColors: ['#FFFFFF', '#F8FAFC', '#FFFFFF'],
  bookPageFill: '#FFFFFF',
  bookStroke: '#1E293B',
  sparkleFill: '#1E293B',
  ribbonFill: '#FFFFFF',
  ribbonAccent: '#1E293B',
};

const CHAMPAGNE_CARD: CardColorSet = {
  panelFill: '#FAF6EE',
  panelStroke: '#B8924A',
  innerBorderStroke: '#D8C39A',
  headingFill: '#1E2F4D',
  accentPrimary: '#B8924A',
  accentSecondary: '#1E2F4D',
  accentHighlight: '#FFFDF8',
  plaqueFill: '#FFFFFF',
  plaqueStroke: '#C9A86A',
  plaqueTitleFill: '#1E2F4D',
  plaqueNameFill: '#7C5D29',
  bookColors: ['#1E2F4D', '#8C3B3B', '#3E5C4E'],
  bookPageFill: '#FDF9F0',
  bookStroke: '#1E2F4D',
  sparkleFill: '#B8924A',
  ribbonFill: '#8C3B3B',
  ribbonAccent: '#D8B56A',
};

export const THEME_PALETTES: Record<ThemeId, BookmarkThemePalette> = {
  'ink-saver': {
    id: 'ink-saver',
    sheetBg: '#FFFFFF',
    cutLineStroke: '#334155',
    holeFill: '#FFFFFF',
    holeStroke: '#334155',
    footerMutedFill: '#64748B',
    footerHeadingFill: '#0F172A',
    titleFont: '"Helvetica", Arial, sans-serif',
    bodyFont: '"Helvetica", Arial, sans-serif',
    metaFont: '"Courier", monospace',
    isLineArt: true,
    backBorderStroke: '#1E293B',
    backAccentFill: '#1E293B',
    backHeadingFill: '#0F172A',
    backMutedFill: '#475569',
    backLineStroke: '#94A3B8',
    backStarStroke: '#334155',
    cards: {
      fireworks: INK_SAVER_CARD,
      clock: INK_SAVER_CARD,
      bell: INK_SAVER_CARD,
      ornament: INK_SAVER_CARD,
    },
  },
  'midnight-gala': {
    id: 'midnight-gala',
    sheetBg: '#FFFFFF',
    cutLineStroke: '#334155',
    holeFill: '#FFFFFF',
    holeStroke: '#1E293B',
    footerMutedFill: '#475569',
    footerHeadingFill: '#0F172A',
    titleFont: '"Helvetica", Arial, sans-serif',
    bodyFont: '"Helvetica", Arial, sans-serif',
    metaFont: '"Courier", monospace',
    isLineArt: false,
    backBorderStroke: '#1E3A5F',
    backAccentFill: '#D4A43C',
    backHeadingFill: '#162844',
    backMutedFill: '#475569',
    backLineStroke: '#CBD5E1',
    backStarStroke: '#B8892B',
    cards: {
      fireworks: {
        panelFill: '#1D4373',
        panelStroke: '#153257',
        innerBorderStroke: '#4D74A3',
        headingFill: '#FFFDF7',
        accentPrimary: '#F2C14E',
        accentSecondary: '#E05A47',
        accentHighlight: '#FFF6D6',
        plaqueFill: '#132D4F',
        plaqueStroke: '#E5B84B',
        plaqueTitleFill: '#FFFFFF',
        plaqueNameFill: '#F5D57A',
        bookColors: ['#C84239', '#315C94', '#2E6F4E'],
        bookPageFill: '#FAF5E8',
        bookStroke: '#10233D',
        sparkleFill: '#FCE39D',
        ribbonFill: '#D44238',
        ribbonAccent: '#F2C14E',
      },
      clock: {
        panelFill: '#563D72',
        panelStroke: '#3E2A54',
        innerBorderStroke: '#836AA1',
        headingFill: '#FFFDF7',
        accentPrimary: '#F0C05A',
        accentSecondary: '#E88DA1',
        accentHighlight: '#FFF8E1',
        plaqueFill: '#3B2752',
        plaqueStroke: '#E5B84B',
        plaqueTitleFill: '#FFFFFF',
        plaqueNameFill: '#F5D57A',
        bookColors: ['#7B4A99', '#3E5B99', '#B84A78'],
        bookPageFill: '#FAF5E8',
        bookStroke: '#291A3B',
        sparkleFill: '#FCE6A4',
        ribbonFill: '#C74B6B',
        ribbonAccent: '#F0C05A',
      },
      bell: {
        panelFill: '#2A5936',
        panelStroke: '#1C3E25',
        innerBorderStroke: '#578563',
        headingFill: '#FFFDF7',
        accentPrimary: '#EBB643',
        accentSecondary: '#C93832',
        accentHighlight: '#FFF5CC',
        plaqueFill: '#1C3F25',
        plaqueStroke: '#EBB643',
        plaqueTitleFill: '#FFFFFF',
        plaqueNameFill: '#F6D782',
        bookColors: ['#C63A32', '#3B754B', '#2F5587'],
        bookPageFill: '#FAF5E8',
        bookStroke: '#142C1A',
        sparkleFill: '#FBE08D',
        ribbonFill: '#C93832',
        ribbonAccent: '#F2C14E',
      },
      ornament: {
        panelFill: '#242A54',
        panelStroke: '#171B3A',
        innerBorderStroke: '#535A8C',
        headingFill: '#FFFDF7',
        accentPrimary: '#C9393F',
        accentSecondary: '#EBB643',
        accentHighlight: '#FFFFFF',
        plaqueFill: '#171C3B',
        plaqueStroke: '#EBB643',
        plaqueTitleFill: '#FFFFFF',
        plaqueNameFill: '#F5D57A',
        bookColors: ['#345791', '#C43A3F', '#29497A'],
        bookPageFill: '#FAF5E8',
        bookStroke: '#10142B',
        sparkleFill: '#FFFFFF',
        ribbonFill: '#C9393F',
        ribbonAccent: '#EBB643',
      },
    },
  },
  'champagne-serif': {
    id: 'champagne-serif',
    sheetBg: '#FFFFFF',
    cutLineStroke: '#7C6540',
    holeFill: '#FFFFFF',
    holeStroke: '#9A7C49',
    footerMutedFill: '#6B5B45',
    footerHeadingFill: '#1E2F4D',
    titleFont: '"Times", Georgia, serif',
    bodyFont: '"Times", Georgia, serif',
    metaFont: '"Times", Georgia, serif',
    isLineArt: false,
    backBorderStroke: '#B8924A',
    backAccentFill: '#B8924A',
    backHeadingFill: '#1E2F4D',
    backMutedFill: '#6B5B45',
    backLineStroke: '#D8C7A8',
    backStarStroke: '#B8924A',
    cards: {
      fireworks: CHAMPAGNE_CARD,
      clock: {
        ...CHAMPAGNE_CARD,
        bookColors: ['#3E5C4E', '#1E2F4D', '#8C3B3B'],
      },
      bell: {
        ...CHAMPAGNE_CARD,
        bookColors: ['#8C3B3B', '#3E5C4E', '#1E2F4D'],
      },
      ornament: {
        ...CHAMPAGNE_CARD,
        bookColors: ['#1E2F4D', '#8C3B3B', '#6E5034'],
      },
    },
  },
  'winter-confetti': {
    id: 'winter-confetti',
    sheetBg: '#FFFFFF',
    cutLineStroke: '#475569',
    holeFill: '#FFFFFF',
    holeStroke: '#334155',
    footerMutedFill: '#475569',
    footerHeadingFill: '#0F172A',
    titleFont: '"Helvetica", Arial, sans-serif',
    bodyFont: '"Helvetica", Arial, sans-serif',
    metaFont: '"Courier", monospace',
    isLineArt: false,
    backBorderStroke: '#2E6F9E',
    backAccentFill: '#E09F3E',
    backHeadingFill: '#1E3A5F',
    backMutedFill: '#475569',
    backLineStroke: '#CBD5E1',
    backStarStroke: '#D48C2E',
    cards: {
      fireworks: {
        panelFill: '#E9F4FB',
        panelStroke: '#2E6F9E',
        innerBorderStroke: '#9EC8E6',
        headingFill: '#133C5C',
        accentPrimary: '#2E6F9E',
        accentSecondary: '#E09F3E',
        accentHighlight: '#FFFFFF',
        plaqueFill: '#FFFFFF',
        plaqueStroke: '#5E9AC4',
        plaqueTitleFill: '#133C5C',
        plaqueNameFill: '#2E6F9E',
        bookColors: ['#D95D5B', '#2E6F9E', '#3A8E7A'],
        bookPageFill: '#FFFDF8',
        bookStroke: '#133C5C',
        sparkleFill: '#E09F3E',
        ribbonFill: '#D95D5B',
        ribbonAccent: '#F3C969',
      },
      clock: {
        panelFill: '#FDF0F4',
        panelStroke: '#B8456A',
        innerBorderStroke: '#E8A8BC',
        headingFill: '#5C1B33',
        accentPrimary: '#B8456A',
        accentSecondary: '#E09F3E',
        accentHighlight: '#FFFFFF',
        plaqueFill: '#FFFFFF',
        plaqueStroke: '#D67C99',
        plaqueTitleFill: '#5C1B33',
        plaqueNameFill: '#A3385B',
        bookColors: ['#B8456A', '#3B6EA5', '#E09F3E'],
        bookPageFill: '#FFFDF8',
        bookStroke: '#5C1B33',
        sparkleFill: '#E09F3E',
        ribbonFill: '#B8456A',
        ribbonAccent: '#F3C969',
      },
      bell: {
        panelFill: '#EBF7F3',
        panelStroke: '#287D6B',
        innerBorderStroke: '#95CFC2',
        headingFill: '#14473D',
        accentPrimary: '#E09F3E',
        accentSecondary: '#C84B5B',
        accentHighlight: '#FFFDF6',
        plaqueFill: '#FFFFFF',
        plaqueStroke: '#5BA998',
        plaqueTitleFill: '#14473D',
        plaqueNameFill: '#287D6B',
        bookColors: ['#C84B5B', '#287D6B', '#3B6EA5'],
        bookPageFill: '#FFFDF8',
        bookStroke: '#14473D',
        sparkleFill: '#E09F3E',
        ribbonFill: '#C84B5B',
        ribbonAccent: '#F3C969',
      },
      ornament: {
        panelFill: '#FEF6E8',
        panelStroke: '#C98324',
        innerBorderStroke: '#EBCB94',
        headingFill: '#59350D',
        accentPrimary: '#C84B5B',
        accentSecondary: '#2E6F9E',
        accentHighlight: '#FFFFFF',
        plaqueFill: '#FFFFFF',
        plaqueStroke: '#DFA957',
        plaqueTitleFill: '#59350D',
        plaqueNameFill: '#A66816',
        bookColors: ['#2E6F9E', '#C84B5B', '#287D6B'],
        bookPageFill: '#FFFDF8',
        bookStroke: '#59350D',
        sparkleFill: '#C98324',
        ribbonFill: '#C84B5B',
        ribbonAccent: '#2E6F9E',
      },
    },
  },
};

/**
 * Generates an SVG path string for a bookmark silhouette inset by `pad`.
 */
export function buildBookmarkPath(
  width: number,
  height: number,
  topShape: BookmarkTopShape,
  pad = 0
): string {
  const x0 = pad;
  const y0 = pad;
  const x1 = width - pad;
  const y1 = height - pad;
  const w = x1 - x0;
  const s = width / 126;

  const bottomR = topShape === 'flat' ? Math.max(3, 6 * s - pad * 0.4) : Math.max(6, 14 * s - pad * 0.5);

  if (topShape === 'chamfered') {
    const ch = Math.max(12, 24 * s - pad * 0.55);
    return [
      `M ${(x0 + ch).toFixed(2)} ${y0.toFixed(2)}`,
      `L ${(x1 - ch).toFixed(2)} ${y0.toFixed(2)}`,
      `L ${x1.toFixed(2)} ${(y0 + ch).toFixed(2)}`,
      `L ${x1.toFixed(2)} ${(y1 - bottomR).toFixed(2)}`,
      `Q ${x1.toFixed(2)} ${y1.toFixed(2)} ${(x1 - bottomR).toFixed(2)} ${y1.toFixed(2)}`,
      `L ${(x0 + bottomR).toFixed(2)} ${y1.toFixed(2)}`,
      `Q ${x0.toFixed(2)} ${y1.toFixed(2)} ${x0.toFixed(2)} ${(y1 - bottomR).toFixed(2)}`,
      `L ${x0.toFixed(2)} ${(y0 + ch).toFixed(2)}`,
      'Z',
    ].join(' ');
  }

  if (topShape === 'rounded') {
    const topR = Math.min(w / 2, Math.max(16, 30 * s - pad * 0.5));
    return [
      `M ${(x0 + topR).toFixed(2)} ${y0.toFixed(2)}`,
      `L ${(x1 - topR).toFixed(2)} ${y0.toFixed(2)}`,
      `Q ${x1.toFixed(2)} ${y0.toFixed(2)} ${x1.toFixed(2)} ${(y0 + topR).toFixed(2)}`,
      `L ${x1.toFixed(2)} ${(y1 - bottomR).toFixed(2)}`,
      `Q ${x1.toFixed(2)} ${y1.toFixed(2)} ${(x1 - bottomR).toFixed(2)} ${y1.toFixed(2)}`,
      `L ${(x0 + bottomR).toFixed(2)} ${y1.toFixed(2)}`,
      `Q ${x0.toFixed(2)} ${y1.toFixed(2)} ${x0.toFixed(2)} ${(y1 - bottomR).toFixed(2)}`,
      `L ${x0.toFixed(2)} ${(y0 + topR).toFixed(2)}`,
      `Q ${x0.toFixed(2)} ${y0.toFixed(2)} ${(x0 + topR).toFixed(2)} ${y0.toFixed(2)}`,
      'Z',
    ].join(' ');
  }

  // Flat top with clean subtle corners
  const topR = Math.max(3, 6 * s - pad * 0.4);
  return [
    `M ${(x0 + topR).toFixed(2)} ${y0.toFixed(2)}`,
    `L ${(x1 - topR).toFixed(2)} ${y0.toFixed(2)}`,
    `Q ${x1.toFixed(2)} ${y0.toFixed(2)} ${x1.toFixed(2)} ${(y0 + topR).toFixed(2)}`,
    `L ${x1.toFixed(2)} ${(y1 - bottomR).toFixed(2)}`,
    `Q ${x1.toFixed(2)} ${y1.toFixed(2)} ${(x1 - bottomR).toFixed(2)} ${y1.toFixed(2)}`,
    `L ${(x0 + bottomR).toFixed(2)} ${y1.toFixed(2)}`,
    `Q ${x0.toFixed(2)} ${y1.toFixed(2)} ${x0.toFixed(2)} ${(y1 - bottomR).toFixed(2)}`,
    `L ${x0.toFixed(2)} ${(y0 + topR).toFixed(2)}`,
    `Q ${x0.toFixed(2)} ${y0.toFixed(2)} ${(x0 + topR).toFixed(2)} ${y0.toFixed(2)}`,
    'Z',
  ].join(' ');
}

function buildFourPointStar(cx: number, cy: number, outerR: number, innerR: number): string {
  const pts: string[] = [];
  for (let i = 0; i < 8; i++) {
    const angle = (i * Math.PI) / 4 - Math.PI / 2;
    const r = i % 2 === 0 ? outerR : innerR;
    pts.push(`${(cx + Math.cos(angle) * r).toFixed(2)},${(cy + Math.sin(angle) * r).toFixed(2)}`);
  }
  return pts.join(' ');
}

export function buildFivePointStar(cx: number, cy: number, outerR: number, innerR: number): string {
  const pts: string[] = [];
  for (let i = 0; i < 10; i++) {
    const angle = (i * Math.PI) / 5 - Math.PI / 2;
    const r = i % 2 === 0 ? outerR : innerR;
    pts.push(`${(cx + Math.cos(angle) * r).toFixed(2)},${(cy + Math.sin(angle) * r).toFixed(2)}`);
  }
  return pts.join(' ');
}

interface MotifProps {
  cx: number;
  centerY: number;
  scale: number;
  colors: CardColorSet;
  isLineArt: boolean;
}

/**
 * Motif 1: Midnight Fireworks
 */
function FireworksMotif({ cx, centerY, scale: s, colors, isLineArt }: MotifProps) {
  const mainCy = centerY - 6 * s;
  const strokePrimary = isLineArt ? colors.accentPrimary : colors.accentPrimary;
  const strokeSecondary = isLineArt ? colors.accentSecondary : colors.accentSecondary;
  const sparkFill = isLineArt ? '#FFFFFF' : colors.sparkleFill;
  const sparkStroke = isLineArt ? colors.accentPrimary : 'none';

  const rays = Array.from({ length: 16 }, (_, idx) => {
    const angle = (idx * Math.PI) / 8;
    const isLong = idx % 2 === 0;
    const rStart = (isLong ? 12 : 16) * s;
    const rEnd = (isLong ? 44 : 31) * s;
    return {
      idx,
      isLong,
      x1: cx + Math.cos(angle) * rStart,
      y1: mainCy + Math.sin(angle) * rStart,
      x2: cx + Math.cos(angle) * rEnd,
      y2: mainCy + Math.sin(angle) * rEnd,
      tipX: cx + Math.cos(angle) * (rEnd + 4.5 * s),
      tipY: mainCy + Math.sin(angle) * (rEnd + 4.5 * s),
    };
  });

  const sub1X = cx - 30 * s;
  const sub1Y = centerY - 66 * s;
  const sub2X = cx + 28 * s;
  const sub2Y = centerY + 60 * s;

  return (
    <g>
      {/* Rising firework launch trails */}
      <path
        d={`M ${(cx - 12 * s).toFixed(1)} ${(centerY + 88 * s).toFixed(1)} Q ${(cx - 6 * s).toFixed(1)} ${(centerY + 48 * s).toFixed(1)} ${cx.toFixed(1)} ${(mainCy + 16 * s).toFixed(1)}`}
        fill="none"
        stroke={colors.innerBorderStroke}
        strokeWidth={1.1 * s}
        strokeDasharray={`${2.5 * s} ${3 * s}`}
      />
      <path
        d={`M ${(cx + 16 * s).toFixed(1)} ${(centerY + 90 * s).toFixed(1)} Q ${(cx + 24 * s).toFixed(1)} ${(centerY + 78 * s).toFixed(1)} ${sub2X.toFixed(1)} ${(sub2Y + 8 * s).toFixed(1)}`}
        fill="none"
        stroke={colors.innerBorderStroke}
        strokeWidth={0.9 * s}
        strokeDasharray={`${2 * s} ${2.5 * s}`}
      />

      {/* Primary firework outer ring */}
      <circle
        cx={cx}
        cy={mainCy}
        r={24 * s}
        fill="none"
        stroke={strokeSecondary}
        strokeWidth={0.85 * s}
        strokeDasharray={`${2 * s} ${3.5 * s}`}
      />

      {rays.map((ray) => (
        <g key={ray.idx}>
          <line
            x1={ray.x1}
            y1={ray.y1}
            x2={ray.x2}
            y2={ray.y2}
            stroke={ray.isLong ? strokePrimary : strokeSecondary}
            strokeWidth={(ray.isLong ? 1.8 : 1.15) * s}
            strokeLinecap="round"
          />
          {ray.isLong ? (
            <circle
              cx={ray.tipX}
              cy={ray.tipY}
              r={2.2 * s}
              fill={sparkFill}
              stroke={sparkStroke}
              strokeWidth={isLineArt ? 0.9 * s : 0}
            />
          ) : null}
        </g>
      ))}

      {/* Central celebratory 5-point star */}
      <polygon
        points={buildFivePointStar(cx, mainCy, 11.5 * s, 5 * s)}
        fill={isLineArt ? '#FFFFFF' : colors.accentHighlight}
        stroke={strokePrimary}
        strokeWidth={1.25 * s}
        strokeLinejoin="round"
      />

      {/* Upper-left secondary starburst */}
      {Array.from({ length: 8 }, (_, idx) => {
        const a = (idx * Math.PI) / 4;
        return (
          <line
            key={`s1-${idx}`}
            x1={sub1X + Math.cos(a) * 4.5 * s}
            y1={sub1Y + Math.sin(a) * 4.5 * s}
            x2={sub1X + Math.cos(a) * (idx % 2 === 0 ? 15 : 10) * s}
            y2={sub1Y + Math.sin(a) * (idx % 2 === 0 ? 15 : 10) * s}
            stroke={strokeSecondary}
            strokeWidth={1.15 * s}
            strokeLinecap="round"
          />
        );
      })}
      <circle
        cx={sub1X}
        cy={sub1Y}
        r={3 * s}
        fill={isLineArt ? '#FFFFFF' : colors.accentPrimary}
        stroke={strokePrimary}
        strokeWidth={0.9 * s}
      />

      {/* Lower-right secondary starburst */}
      {Array.from({ length: 8 }, (_, idx) => {
        const a = (idx * Math.PI) / 4 + Math.PI / 8;
        return (
          <line
            key={`s2-${idx}`}
            x1={sub2X + Math.cos(a) * 4 * s}
            y1={sub2Y + Math.sin(a) * 4 * s}
            x2={sub2X + Math.cos(a) * (idx % 2 === 0 ? 14 : 9.5) * s}
            y2={sub2Y + Math.sin(a) * (idx % 2 === 0 ? 14 : 9.5) * s}
            stroke={strokePrimary}
            strokeWidth={1.1 * s}
            strokeLinecap="round"
          />
        );
      })}
      <circle
        cx={sub2X}
        cy={sub2Y}
        r={2.8 * s}
        fill={isLineArt ? '#FFFFFF' : colors.accentSecondary}
        stroke={strokePrimary}
        strokeWidth={0.9 * s}
      />

      {/* Ambient four-point sparkles */}
      <polygon
        points={buildFourPointStar(cx + 34 * s, centerY - 58 * s, 7.5 * s, 2.2 * s)}
        fill={sparkFill}
        stroke={sparkStroke}
        strokeWidth={isLineArt ? 0.9 * s : 0}
      />
      <polygon
        points={buildFourPointStar(cx - 33 * s, centerY + 52 * s, 6.5 * s, 2 * s)}
        fill={sparkFill}
        stroke={sparkStroke}
        strokeWidth={isLineArt ? 0.9 * s : 0}
      />
      <circle cx={cx - 38 * s} cy={centerY + 8 * s} r={1.8 * s} fill={colors.sparkleFill} />
      <circle cx={cx + 39 * s} cy={centerY - 12 * s} r={1.8 * s} fill={colors.sparkleFill} />
    </g>
  );
}

/**
 * Motif 2: Midnight Countdown Clock striking 12:00
 */
function ClockMotif({ cx, centerY, scale: s, colors, isLineArt }: MotifProps) {
  const clockCy = centerY + 8 * s;
  const outerR = 39 * s;
  const faceR = 33 * s;
  const strokeCol = isLineArt ? colors.accentPrimary : colors.bookStroke;
  const goldCol = isLineArt ? '#FFFFFF' : colors.accentPrimary;
  const faceFill = isLineArt ? '#FFFFFF' : colors.accentHighlight;
  const dialInk = isLineArt ? colors.accentPrimary : '#1E293B';

  const ticks = Array.from({ length: 12 }, (_, idx) => {
    const angle = (idx * Math.PI) / 6 - Math.PI / 2;
    const isCardinal = idx % 3 === 0;
    const r1 = (isCardinal ? 23.5 : 26.5) * s;
    const r2 = 30 * s;
    return {
      idx,
      isCardinal,
      x1: cx + Math.cos(angle) * r1,
      y1: clockCy + Math.sin(angle) * r1,
      x2: cx + Math.cos(angle) * r2,
      y2: clockCy + Math.sin(angle) * r2,
    };
  });

  return (
    <g>
      {/* Hanging ribbon cord from top */}
      <line
        x1={cx}
        y1={centerY - 76 * s}
        x2={cx}
        y2={clockCy - outerR - 10 * s}
        stroke={isLineArt ? colors.accentPrimary : colors.accentPrimary}
        strokeWidth={1.8 * s}
      />

      {/* Crown top ring & stem */}
      <circle
        cx={cx}
        cy={clockCy - outerR - 10 * s}
        r={6 * s}
        fill="none"
        stroke={isLineArt ? colors.accentPrimary : colors.accentPrimary}
        strokeWidth={2 * s}
      />
      <rect
        x={cx - 4.5 * s}
        y={clockCy - outerR - 5.5 * s}
        width={9 * s}
        height={6.5 * s}
        rx={1.5 * s}
        fill={goldCol}
        stroke={strokeCol}
        strokeWidth={1 * s}
      />

      {/* Festive chime arcs flanking the clock */}
      <path
        d={`M ${(cx - 46 * s).toFixed(1)} ${(clockCy - 18 * s).toFixed(1)} A ${(48 * s).toFixed(1)} ${(48 * s).toFixed(1)} 0 0 0 ${(cx - 46 * s).toFixed(1)} ${(clockCy + 18 * s).toFixed(1)}`}
        fill="none"
        stroke={colors.sparkleFill}
        strokeWidth={1.15 * s}
        strokeLinecap="round"
      />
      <path
        d={`M ${(cx + 46 * s).toFixed(1)} ${(clockCy - 18 * s).toFixed(1)} A ${(48 * s).toFixed(1)} ${(48 * s).toFixed(1)} 0 0 1 ${(cx + 46 * s).toFixed(1)} ${(clockCy + 18 * s).toFixed(1)}`}
        fill="none"
        stroke={colors.sparkleFill}
        strokeWidth={1.15 * s}
        strokeLinecap="round"
      />

      {/* Outer brass/gold bezel */}
      <circle
        cx={cx}
        cy={clockCy}
        r={outerR}
        fill={goldCol}
        stroke={strokeCol}
        strokeWidth={1.3 * s}
      />
      {/* Clock face */}
      <circle
        cx={cx}
        cy={clockCy}
        r={faceR}
        fill={faceFill}
        stroke={strokeCol}
        strokeWidth={1.1 * s}
      />
      {/* Subtle inner decorative track */}
      <circle
        cx={cx}
        cy={clockCy}
        r={21 * s}
        fill="none"
        stroke={colors.innerBorderStroke}
        strokeWidth={0.7 * s}
        strokeDasharray={`${2 * s} ${2 * s}`}
      />

      {/* 12 hour markers */}
      {ticks.map((t) => (
        <line
          key={t.idx}
          x1={t.x1}
          y1={t.y1}
          x2={t.x2}
          y2={t.y2}
          stroke={dialInk}
          strokeWidth={(t.isCardinal ? 1.8 : 0.95) * s}
          strokeLinecap="round"
        />
      ))}

      {/* Roman XII at top */}
      <text
        x={cx}
        y={clockCy - 13 * s}
        fill={dialInk}
        fontFamily='"Times", Georgia, serif'
        fontSize={7.5 * s}
        fontWeight={700}
        textAnchor="middle"
        dominantBaseline="alphabetic"
      >
        XII
      </text>

      {/* Clock hands striking midnight (11:59 / 12:00 celebratory chime) */}
      <line
        x1={cx}
        y1={clockCy}
        x2={cx}
        y2={clockCy - 23 * s}
        stroke={dialInk}
        strokeWidth={1.9 * s}
        strokeLinecap="round"
      />
      <line
        x1={cx}
        y1={clockCy}
        x2={cx - 4.5 * s}
        y2={clockCy - 15 * s}
        stroke={isLineArt ? colors.accentPrimary : colors.ribbonFill}
        strokeWidth={2.2 * s}
        strokeLinecap="round"
      />
      {/* Center pivot pin */}
      <circle
        cx={cx}
        cy={clockCy}
        r={3.2 * s}
        fill={isLineArt ? '#FFFFFF' : colors.ribbonFill}
        stroke={dialInk}
        strokeWidth={1 * s}
      />

      {/* Bottom ornamental tassel drop under clock */}
      <polygon
        points={`${cx.toFixed(1)},${(clockCy + outerR + 1 * s).toFixed(1)} ${(cx - 5 * s).toFixed(1)},${(clockCy + outerR + 9 * s).toFixed(1)} ${cx.toFixed(1)},${(clockCy + outerR + 17 * s).toFixed(1)} ${(cx + 5 * s).toFixed(1)},${(clockCy + outerR + 9 * s).toFixed(1)}`}
        fill={isLineArt ? '#FFFFFF' : colors.accentSecondary}
        stroke={strokeCol}
        strokeWidth={1 * s}
      />

      {/* Sparkling midnight stars */}
      <polygon
        points={buildFourPointStar(cx - 33 * s, centerY - 56 * s, 8 * s, 2.3 * s)}
        fill={isLineArt ? '#FFFFFF' : colors.sparkleFill}
        stroke={isLineArt ? colors.accentPrimary : 'none'}
        strokeWidth={isLineArt ? 0.9 * s : 0}
      />
      <polygon
        points={buildFourPointStar(cx + 34 * s, centerY - 46 * s, 6.5 * s, 2 * s)}
        fill={isLineArt ? '#FFFFFF' : colors.sparkleFill}
        stroke={isLineArt ? colors.accentPrimary : 'none'}
        strokeWidth={isLineArt ? 0.9 * s : 0}
      />
      <polygon
        points={buildFourPointStar(cx + 32 * s, centerY + 62 * s, 7 * s, 2.1 * s)}
        fill={isLineArt ? '#FFFFFF' : colors.sparkleFill}
        stroke={isLineArt ? colors.accentPrimary : 'none'}
        strokeWidth={isLineArt ? 0.9 * s : 0}
      />
      <circle cx={cx - 34 * s} cy={centerY + 58 * s} r={2 * s} fill={colors.sparkleFill} />
    </g>
  );
}

/**
 * Motif 3: Celebration Bell with Ribbon Bow (directly inspired by reference Bookmark #3)
 */
function BellMotif({ cx, centerY, scale: s, colors, isLineArt }: MotifProps) {
  const bowCy = centerY - 34 * s;
  const bellTopY = centerY - 24 * s;
  const strokeCol = isLineArt ? colors.accentPrimary : colors.bookStroke;
  const bellFill = isLineArt ? '#FFFFFF' : colors.accentPrimary;
  const ribbonFill = isLineArt ? '#FFFFFF' : colors.ribbonFill;
  const highlightFill = isLineArt ? '#FFFFFF' : colors.accentHighlight;

  return (
    <g>
      {/* Hanging ribbon cord from top */}
      <rect
        x={cx - 2.2 * s}
        y={centerY - 78 * s}
        width={4.4 * s}
        height={40 * s}
        fill={isLineArt ? '#FFFFFF' : colors.ribbonAccent}
        stroke={strokeCol}
        strokeWidth={0.9 * s}
      />

      {/* Bell body */}
      <path
        d={[
          `M ${(cx - 12 * s).toFixed(1)} ${(bellTopY + 4 * s).toFixed(1)}`,
          `C ${(cx - 26 * s).toFixed(1)} ${(bellTopY + 12 * s).toFixed(1)}, ${(cx - 28 * s).toFixed(1)} ${(bellTopY + 54 * s).toFixed(1)}, ${(cx - 42 * s).toFixed(1)} ${(bellTopY + 72 * s).toFixed(1)}`,
          `Q ${(cx - 44 * s).toFixed(1)} ${(bellTopY + 80 * s).toFixed(1)} ${(cx - 34 * s).toFixed(1)} ${(bellTopY + 82 * s).toFixed(1)}`,
          `Q ${cx.toFixed(1)} ${(bellTopY + 88 * s).toFixed(1)} ${(cx + 34 * s).toFixed(1)} ${(bellTopY + 82 * s).toFixed(1)}`,
          `Q ${(cx + 44 * s).toFixed(1)} ${(bellTopY + 80 * s).toFixed(1)} ${(cx + 42 * s).toFixed(1)} ${(bellTopY + 72 * s).toFixed(1)}`,
          `C ${(cx + 28 * s).toFixed(1)} ${(bellTopY + 54 * s).toFixed(1)}, ${(cx + 26 * s).toFixed(1)} ${(bellTopY + 12 * s).toFixed(1)}, ${(cx + 12 * s).toFixed(1)} ${(bellTopY + 4 * s).toFixed(1)}`,
          'Z',
        ].join(' ')}
        fill={bellFill}
        stroke={strokeCol}
        strokeWidth={1.3 * s}
        strokeLinejoin="round"
      />

      {/* Bell decorative lower rim band */}
      <path
        d={`M ${(cx - 32 * s).toFixed(1)} ${(bellTopY + 62 * s).toFixed(1)} Q ${cx.toFixed(1)} ${(bellTopY + 69 * s).toFixed(1)} ${(cx + 32 * s).toFixed(1)} ${(bellTopY + 62 * s).toFixed(1)}`}
        fill="none"
        stroke={strokeCol}
        strokeWidth={1 * s}
      />
      <path
        d={`M ${(cx - 36 * s).toFixed(1)} ${(bellTopY + 70 * s).toFixed(1)} Q ${cx.toFixed(1)} ${(bellTopY + 77 * s).toFixed(1)} ${(cx + 36 * s).toFixed(1)} ${(bellTopY + 70 * s).toFixed(1)}`}
        fill="none"
        stroke={strokeCol}
        strokeWidth={1 * s}
      />

      {/* Bell glossy flat vector highlight rib */}
      {!isLineArt ? (
        <path
          d={`M ${(cx - 10 * s).toFixed(1)} ${(bellTopY + 16 * s).toFixed(1)} Q ${(cx - 16 * s).toFixed(1)} ${(bellTopY + 38 * s).toFixed(1)} ${(cx - 22 * s).toFixed(1)} ${(bellTopY + 56 * s).toFixed(1)}`}
          fill="none"
          stroke={highlightFill}
          strokeWidth={2.8 * s}
          strokeLinecap="round"
        />
      ) : null}

      {/* Bell underside lip & clapper */}
      <ellipse
        cx={cx}
        cy={bellTopY + 83 * s}
        rx={26 * s}
        ry={5 * s}
        fill={isLineArt ? '#FFFFFF' : strokeCol}
        stroke={strokeCol}
        strokeWidth={1 * s}
      />
      <circle
        cx={cx}
        cy={bellTopY + 89 * s}
        r={7.5 * s}
        fill={bellFill}
        stroke={strokeCol}
        strokeWidth={1.25 * s}
      />

      {/* Festive ribbon bow tails */}
      <polygon
        points={`${(cx - 4 * s).toFixed(1)},${(bowCy + 4 * s).toFixed(1)} ${(cx - 24 * s).toFixed(1)},${(bowCy + 26 * s).toFixed(1)} ${(cx - 14 * s).toFixed(1)},${(bowCy + 24 * s).toFixed(1)} ${(cx - 10 * s).toFixed(1)},${(bowCy + 30 * s).toFixed(1)} ${(cx - 1 * s).toFixed(1)},${(bowCy + 8 * s).toFixed(1)}`}
        fill={ribbonFill}
        stroke={strokeCol}
        strokeWidth={1.15 * s}
        strokeLinejoin="round"
      />
      <polygon
        points={`${(cx + 4 * s).toFixed(1)},${(bowCy + 4 * s).toFixed(1)} ${(cx + 24 * s).toFixed(1)},${(bowCy + 26 * s).toFixed(1)} ${(cx + 14 * s).toFixed(1)},${(bowCy + 24 * s).toFixed(1)} ${(cx + 10 * s).toFixed(1)},${(bowCy + 30 * s).toFixed(1)} ${(cx + 1 * s).toFixed(1)},${(bowCy + 8 * s).toFixed(1)}`}
        fill={ribbonFill}
        stroke={strokeCol}
        strokeWidth={1.15 * s}
        strokeLinejoin="round"
      />

      {/* Bow left & right loops */}
      <path
        d={`M ${cx.toFixed(1)} ${bowCy.toFixed(1)} C ${(cx - 18 * s).toFixed(1)} ${(bowCy - 22 * s).toFixed(1)}, ${(cx - 42 * s).toFixed(1)} ${(bowCy - 12 * s).toFixed(1)}, ${(cx - 34 * s).toFixed(1)} ${(bowCy + 4 * s).toFixed(1)} C ${(cx - 28 * s).toFixed(1)} ${(bowCy + 14 * s).toFixed(1)}, ${(cx - 10 * s).toFixed(1)} ${(bowCy + 8 * s).toFixed(1)}, ${cx.toFixed(1)} ${(bowCy + 3 * s).toFixed(1)} Z`}
        fill={ribbonFill}
        stroke={strokeCol}
        strokeWidth={1.25 * s}
        strokeLinejoin="round"
      />
      <path
        d={`M ${cx.toFixed(1)} ${bowCy.toFixed(1)} C ${(cx + 18 * s).toFixed(1)} ${(bowCy - 22 * s).toFixed(1)}, ${(cx + 42 * s).toFixed(1)} ${(bowCy - 12 * s).toFixed(1)}, ${(cx + 34 * s).toFixed(1)} ${(bowCy + 4 * s).toFixed(1)} C ${(cx + 28 * s).toFixed(1)} ${(bowCy + 14 * s).toFixed(1)}, ${(cx + 10 * s).toFixed(1)} ${(bowCy + 8 * s).toFixed(1)}, ${cx.toFixed(1)} ${(bowCy + 3 * s).toFixed(1)} Z`}
        fill={ribbonFill}
        stroke={strokeCol}
        strokeWidth={1.25 * s}
        strokeLinejoin="round"
      />

      {/* Bow center knot */}
      <rect
        x={cx - 6.5 * s}
        y={bowCy - 6 * s}
        width={13 * s}
        height={13 * s}
        rx={4 * s}
        fill={ribbonFill}
        stroke={strokeCol}
        strokeWidth={1.25 * s}
      />

      {/* Festive chime sparkles */}
      <polygon
        points={buildFourPointStar(cx - 34 * s, centerY - 62 * s, 7.5 * s, 2.2 * s)}
        fill={isLineArt ? '#FFFFFF' : colors.sparkleFill}
        stroke={isLineArt ? colors.accentPrimary : 'none'}
        strokeWidth={isLineArt ? 0.9 * s : 0}
      />
      <polygon
        points={buildFourPointStar(cx + 36 * s, centerY + 42 * s, 7 * s, 2.1 * s)}
        fill={isLineArt ? '#FFFFFF' : colors.sparkleFill}
        stroke={isLineArt ? colors.accentPrimary : 'none'}
        strokeWidth={isLineArt ? 0.9 * s : 0}
      />
      <polygon
        points={buildFourPointStar(cx - 32 * s, centerY + 62 * s, 5.5 * s, 1.7 * s)}
        fill={isLineArt ? '#FFFFFF' : colors.sparkleFill}
        stroke={isLineArt ? colors.accentPrimary : 'none'}
        strokeWidth={isLineArt ? 0.9 * s : 0}
      />
    </g>
  );
}

/**
 * Motif 4: Starlight Medallion Ornament & Confetti (directly inspired by reference Bookmark #4)
 */
function OrnamentMotif({ cx, centerY, scale: s, colors, isLineArt }: MotifProps) {
  const ballCy = centerY + 6 * s;
  const ballR = 40 * s;
  const strokeCol = isLineArt ? colors.accentPrimary : colors.bookStroke;
  const ballFill = isLineArt ? '#FFFFFF' : colors.accentPrimary;
  const capFill = isLineArt ? '#FFFFFF' : colors.accentSecondary;
  const starFill = isLineArt ? '#FFFFFF' : colors.accentHighlight;

  // 8-spoke crisp snowflake/starlight medallion inside the bauble
  const spokes = Array.from({ length: 8 }, (_, idx) => {
    const angle = (idx * Math.PI) / 4;
    const isMajor = idx % 2 === 0;
    const len = (isMajor ? 24 : 18) * s;
    const x2 = cx + Math.cos(angle) * len;
    const y2 = ballCy + Math.sin(angle) * len;
    const bDist = (isMajor ? 15 : 11) * s;
    const bx = cx + Math.cos(angle) * bDist;
    const by = ballCy + Math.sin(angle) * bDist;
    const perpA = angle + Math.PI / 4;
    const perpB = angle - Math.PI / 4;
    const branchLen = (isMajor ? 6 : 4.5) * s;
    return {
      idx,
      x2,
      y2,
      bx,
      by,
      p1x: bx + Math.cos(perpA) * branchLen,
      p1y: by + Math.sin(perpA) * branchLen,
      p2x: bx + Math.cos(perpB) * branchLen,
      p2y: by + Math.sin(perpB) * branchLen,
    };
  });

  return (
    <g>
      {/* Hanging cord */}
      <line
        x1={cx}
        y1={centerY - 78 * s}
        x2={cx}
        y2={ballCy - ballR - 14 * s}
        stroke={isLineArt ? colors.accentPrimary : colors.accentSecondary}
        strokeWidth={1.6 * s}
      />

      {/* Cap hanger ring & crown */}
      <circle
        cx={cx}
        cy={ballCy - ballR - 13 * s}
        r={5 * s}
        fill="none"
        stroke={isLineArt ? colors.accentPrimary : colors.accentSecondary}
        strokeWidth={1.8 * s}
      />
      <rect
        x={cx - 9 * s}
        y={ballCy - ballR - 9 * s}
        width={18 * s}
        height={10 * s}
        rx={2.5 * s}
        fill={capFill}
        stroke={strokeCol}
        strokeWidth={1.15 * s}
      />

      {/* Main circular bauble */}
      <circle
        cx={cx}
        cy={ballCy}
        r={ballR}
        fill={ballFill}
        stroke={strokeCol}
        strokeWidth={1.35 * s}
      />

      {/* Inner stitched filigree ring */}
      <circle
        cx={cx}
        cy={ballCy}
        r={32.5 * s}
        fill="none"
        stroke={isLineArt ? colors.accentPrimary : colors.accentHighlight}
        strokeWidth={1 * s}
        strokeDasharray={`${3 * s} ${3 * s}`}
      />

      {/* Starlight snowflake emblem inside the bauble */}
      {spokes.map((sp) => (
        <g key={sp.idx}>
          <line
            x1={cx}
            y1={ballCy}
            x2={sp.x2}
            y2={sp.y2}
            stroke={isLineArt ? colors.accentPrimary : colors.accentHighlight}
            strokeWidth={1.5 * s}
            strokeLinecap="round"
          />
          <line
            x1={sp.bx}
            y1={sp.by}
            x2={sp.p1x}
            y2={sp.p1y}
            stroke={isLineArt ? colors.accentPrimary : colors.accentHighlight}
            strokeWidth={1.15 * s}
            strokeLinecap="round"
          />
          <line
            x1={sp.bx}
            y1={sp.by}
            x2={sp.p2x}
            y2={sp.p2y}
            stroke={isLineArt ? colors.accentPrimary : colors.accentHighlight}
            strokeWidth={1.15 * s}
            strokeLinecap="round"
          />
        </g>
      ))}

      {/* Center diamond */}
      <polygon
        points={buildFourPointStar(cx, ballCy, 7.5 * s, 3.2 * s)}
        fill={starFill}
        stroke={isLineArt ? colors.accentPrimary : strokeCol}
        strokeWidth={0.9 * s}
      />

      {/* Floating New Year confetti & diamonds around the bauble */}
      <rect
        x={cx - 38 * s}
        y={centerY - 56 * s}
        width={6 * s}
        height={6 * s}
        transform={`rotate(45 ${(cx - 35 * s).toFixed(1)} ${(centerY - 53 * s).toFixed(1)})`}
        fill={isLineArt ? '#FFFFFF' : colors.accentSecondary}
        stroke={strokeCol}
        strokeWidth={0.9 * s}
      />
      <rect
        x={cx + 32 * s}
        y={centerY - 50 * s}
        width={5.5 * s}
        height={5.5 * s}
        transform={`rotate(20 ${(cx + 34.7 * s).toFixed(1)} ${(centerY - 47.2 * s).toFixed(1)})`}
        fill={isLineArt ? '#FFFFFF' : colors.sparkleFill}
        stroke={isLineArt ? strokeCol : 'none'}
        strokeWidth={isLineArt ? 0.9 * s : 0}
      />
      <polygon
        points={buildFourPointStar(cx - 34 * s, centerY + 62 * s, 7.5 * s, 2.2 * s)}
        fill={isLineArt ? '#FFFFFF' : colors.sparkleFill}
        stroke={isLineArt ? colors.accentPrimary : 'none'}
        strokeWidth={isLineArt ? 0.9 * s : 0}
      />
      <polygon
        points={buildFourPointStar(cx + 35 * s, centerY + 56 * s, 6 * s, 1.8 * s)}
        fill={isLineArt ? '#FFFFFF' : colors.accentSecondary}
        stroke={isLineArt ? colors.accentPrimary : 'none'}
        strokeWidth={isLineArt ? 0.9 * s : 0}
      />
      <circle cx={cx + 38 * s} cy={centerY - 12 * s} r={2 * s} fill={colors.sparkleFill} />
      <circle cx={cx - 39 * s} cy={centerY + 26 * s} r={1.8 * s} fill={colors.sparkleFill} />
    </g>
  );
}

export function BookmarkHeroMotif(props: MotifProps & { motifId: BookmarkMotifId }) {
  switch (props.motifId) {
    case 'fireworks':
      return <FireworksMotif {...props} />;
    case 'clock':
      return <ClockMotif {...props} />;
    case 'bell':
      return <BellMotif {...props} />;
    case 'ornament':
      return <OrnamentMotif {...props} />;
  }
}

/**
 * Signature Cozy Stack of 3 Books at the base of each bookmark (directly echoing the reference image)
 */
export function BookStackMotif({
  cx,
  baseY,
  scale: s,
  colors,
  isLineArt,
}: {
  cx: number;
  baseY: number;
  scale: number;
  colors: CardColorSet;
  isLineArt: boolean;
}) {
  const strokeCol = colors.bookStroke;
  const pageFill = colors.bookPageFill;

  // Render 3 stacked books from bottom (index 2) to top (index 0)
  const books = [
    {
      y: baseY - 22 * s,
      w: 84 * s,
      h: 21 * s,
      offsetX: -2 * s,
      coverFill: colors.bookColors[2],
      spineSide: 'left' as const,
    },
    {
      y: baseY - 42 * s,
      w: 78 * s,
      h: 20 * s,
      offsetX: 3 * s,
      coverFill: colors.bookColors[1],
      spineSide: 'right' as const,
    },
    {
      y: baseY - 61 * s,
      w: 72 * s,
      h: 19 * s,
      offsetX: -3 * s,
      coverFill: colors.bookColors[0],
      spineSide: 'left' as const,
    },
  ];

  return (
    <g>
      {/* Subtle grounded snow/shadow line under the bottom book */}
      <ellipse
        cx={cx}
        cy={baseY + 2 * s}
        rx={44 * s}
        ry={4.5 * s}
        fill={isLineArt ? '#F1F5F9' : colors.innerBorderStroke}
        stroke={isLineArt ? colors.bookStroke : 'none'}
        strokeWidth={isLineArt ? 0.6 * s : 0}
      />

      {books.map((bk, idx) => {
        const bx = cx - bk.w / 2 + bk.offsetX;
        const pageInset = 14 * s;
        const coverThick = 3.2 * s;
        const isLeftSpine = bk.spineSide === 'left';

        return (
          <g key={idx}>
            {/* Main book cover shell */}
            <rect
              x={bx}
              y={bk.y}
              width={bk.w}
              height={bk.h}
              rx={3 * s}
              fill={bk.coverFill}
              stroke={strokeCol}
              strokeWidth={1.15 * s}
            />

            {/* Cream page block on the open fore-edge side */}
            <rect
              x={isLeftSpine ? bx + bk.w - pageInset - 2 * s : bx + 2 * s}
              y={bk.y + coverThick}
              width={pageInset}
              height={bk.h - coverThick * 2}
              rx={1 * s}
              fill={pageFill}
              stroke={strokeCol}
              strokeWidth={0.85 * s}
            />

            {/* Subtle horizontal page lines inside page block */}
            <line
              x1={(isLeftSpine ? bx + bk.w - pageInset : bx + 4 * s)}
              y1={bk.y + bk.h * 0.42}
              x2={(isLeftSpine ? bx + bk.w - 3.5 * s : bx + pageInset + 0.5 * s)}
              y2={bk.y + bk.h * 0.42}
              stroke={strokeCol}
              strokeWidth={0.55 * s}
            />
            <line
              x1={(isLeftSpine ? bx + bk.w - pageInset : bx + 4 * s)}
              y1={bk.y + bk.h * 0.58}
              x2={(isLeftSpine ? bx + bk.w - 3.5 * s : bx + pageInset + 0.5 * s)}
              y2={bk.y + bk.h * 0.58}
              stroke={strokeCol}
              strokeWidth={0.55 * s}
            />

            {/* Decorative spine ridges */}
            <line
              x1={isLeftSpine ? bx + 10 * s : bx + bk.w - 10 * s}
              y1={bk.y + 1.5 * s}
              x2={isLeftSpine ? bx + 10 * s : bx + bk.w - 10 * s}
              y2={bk.y + bk.h - 1.5 * s}
              stroke={isLineArt ? strokeCol : colors.accentHighlight}
              strokeWidth={0.9 * s}
            />
            <line
              x1={isLeftSpine ? bx + 15 * s : bx + bk.w - 15 * s}
              y1={bk.y + 1.5 * s}
              x2={isLeftSpine ? bx + 15 * s : bx + bk.w - 15 * s}
              y2={bk.y + bk.h - 1.5 * s}
              stroke={isLineArt ? strokeCol : colors.accentHighlight}
              strokeWidth={0.9 * s}
            />

            {/* Miniature spine label plate */}
            <rect
              x={isLeftSpine ? bx + 24 * s : bx + pageInset + 10 * s}
              y={bk.y + bk.h / 2 - 2.6 * s}
              width={bk.w - pageInset - 40 * s}
              height={5.2 * s}
              rx={1.5 * s}
              fill={isLineArt ? '#FFFFFF' : colors.accentHighlight}
              stroke={strokeCol}
              strokeWidth={0.7 * s}
            />
          </g>
        );
      })}

      {/* Small celebratory bookmark ribbon peeking out of the top book */}
      <polygon
        points={`${(cx + 12 * s).toFixed(1)},${(baseY - 61 * s).toFixed(1)} ${(cx + 17 * s).toFixed(1)},${(baseY - 61 * s).toFixed(1)} ${(cx + 17 * s).toFixed(1)},${(baseY - 47 * s).toFixed(1)} ${(cx + 14.5 * s).toFixed(1)},${(baseY - 50.5 * s).toFixed(1)} ${(cx + 12 * s).toFixed(1)},${(baseY - 47 * s).toFixed(1)}`}
        fill={isLineArt ? '#FFFFFF' : colors.ribbonFill}
        stroke={strokeCol}
        strokeWidth={0.85 * s}
        strokeLinejoin="round"
      />
    </g>
  );
}

/**
 * Miniature open-book vector emblem for the Page 2 Reading Log footer
 */
export function MiniOpenBookIcon({
  cx,
  cy,
  scale: s,
  stroke,
}: {
  cx: number;
  cy: number;
  scale: number;
  stroke: string;
}) {
  return (
    <g>
      <path
        d={`M ${cx.toFixed(1)} ${(cy - 5 * s).toFixed(1)} Q ${(cx - 7 * s).toFixed(1)} ${(cy - 8 * s).toFixed(1)} ${(cx - 14 * s).toFixed(1)} ${(cy - 4 * s).toFixed(1)} L ${(cx - 14 * s).toFixed(1)} ${(cy + 6 * s).toFixed(1)} Q ${(cx - 7 * s).toFixed(1)} ${(cy + 3 * s).toFixed(1)} ${cx.toFixed(1)} ${(cy + 6 * s).toFixed(1)} Z`}
        fill="#FFFFFF"
        stroke={stroke}
        strokeWidth={1 * s}
        strokeLinejoin="round"
      />
      <path
        d={`M ${cx.toFixed(1)} ${(cy - 5 * s).toFixed(1)} Q ${(cx + 7 * s).toFixed(1)} ${(cy - 8 * s).toFixed(1)} ${(cx + 14 * s).toFixed(1)} ${(cy - 4 * s).toFixed(1)} L ${(cx + 14 * s).toFixed(1)} ${(cy + 6 * s).toFixed(1)} Q ${(cx + 7 * s).toFixed(1)} ${(cy + 3 * s).toFixed(1)} ${cx.toFixed(1)} ${(cy + 6 * s).toFixed(1)} Z`}
        fill="#FFFFFF"
        stroke={stroke}
        strokeWidth={1 * s}
        strokeLinejoin="round"
      />
    </g>
  );
}

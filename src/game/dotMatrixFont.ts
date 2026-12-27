// Authentic 5x7 dot-matrix module font for the Familiada LED board.
// Every glyph is 7 rows of 5-char strings ('#' = lit LED, '.' = dim LED).

export const MODULE_COLS = 5;
export const MODULE_ROWS = 7;

export const FONT_5X7: Record<string, string[]> = {
  ' ': ['.....', '.....', '.....', '.....', '.....', '.....', '.....'],
  A: ['.###.', '#...#', '#...#', '#####', '#...#', '#...#', '#...#'],
  B: ['####.', '#...#', '#...#', '####.', '#...#', '#...#', '####.'],
  C: ['.###.', '#...#', '#....', '#....', '#....', '#...#', '.###.'],
  D: ['####.', '#...#', '#...#', '#...#', '#...#', '#...#', '####.'],
  E: ['#####', '#....', '#....', '####.', '#....', '#....', '#####'],
  F: ['#####', '#....', '#....', '####.', '#....', '#....', '#....'],
  G: ['.###.', '#...#', '#....', '#.###', '#...#', '#...#', '.###.'],
  H: ['#...#', '#...#', '#...#', '#####', '#...#', '#...#', '#...#'],
  I: ['.###.', '..#..', '..#..', '..#..', '..#..', '..#..', '.###.'],
  J: ['..###', '...#.', '...#.', '...#.', '#..#.', '#..#.', '.##..'],
  K: ['#...#', '#..#.', '#.#..', '##...', '#.#..', '#..#.', '#...#'],
  L: ['#....', '#....', '#....', '#....', '#....', '#....', '#####'],
  M: ['#...#', '##.##', '#.#.#', '#.#.#', '#...#', '#...#', '#...#'],
  N: ['#...#', '##..#', '#.#.#', '#..##', '#...#', '#...#', '#...#'],
  O: ['.###.', '#...#', '#...#', '#...#', '#...#', '#...#', '.###.'],
  P: ['####.', '#...#', '#...#', '####.', '#....', '#....', '#....'],
  Q: ['.###.', '#...#', '#...#', '#...#', '#.#.#', '#..#.', '.##.#'],
  R: ['####.', '#...#', '#...#', '####.', '#.#..', '#..#.', '#...#'],
  S: ['.####', '#....', '#....', '.###.', '....#', '....#', '####.'],
  T: ['#####', '..#..', '..#..', '..#..', '..#..', '..#..', '..#..'],
  U: ['#...#', '#...#', '#...#', '#...#', '#...#', '#...#', '.###.'],
  V: ['#...#', '#...#', '#...#', '#...#', '#...#', '.#.#.', '..#..'],
  W: ['#...#', '#...#', '#...#', '#.#.#', '#.#.#', '##.##', '#...#'],
  X: ['#...#', '#...#', '.#.#.', '..#..', '.#.#.', '#...#', '#...#'],
  Y: ['#...#', '#...#', '.#.#.', '..#..', '..#..', '..#..', '..#..'],
  Z: ['#####', '....#', '...#.', '..#..', '.#...', '#....', '#####'],

  // Polish accents (so classic team names like KOMUNIŚCI render accurately!)
  Ś: ['..#..', '.####', '#....', '.###.', '....#', '....#', '####.'],
  Ć: ['..#..', '.###.', '#...#', '#....', '#....', '#...#', '.###.'],
  Ń: ['..#..', '#...#', '##..#', '#.#.#', '#..##', '#...#', '#...#'],
  Ó: ['..#..', '.###.', '#...#', '#...#', '#...#', '#...#', '.###.'],
  Ł: ['#....', '#....', '#..#.', '#.#..', '##...', '#....', '#####'],
  Ż: ['..#..', '#####', '...#.', '..#..', '.#...', '#....', '#####'],
  Ź: ['..#..', '#####', '...#.', '..#..', '.#...', '#....', '#####'],
  Ą: ['.###.', '#...#', '#####', '#...#', '#...#', '#...#', '...#.'],
  Ę: ['#####', '#....', '####.', '#....', '#####', '...#.', '..#..'],

  // German umlauts
  Ä: ['.#.#.', '.....', '.###.', '#...#', '#####', '#...#', '#...#'],
  Ö: ['.#.#.', '.....', '.###.', '#...#', '#...#', '#...#', '.###.'],
  Ü: ['.#.#.', '.....', '#...#', '#...#', '#...#', '#...#', '.###.'],

  // Regional Indonesian & European accents (Bali SAMIANÉ, Sunda, Jawa)
  É: ['...#.', '..#..', '#####', '#....', '####.', '#....', '#####'],
  È: ['.#...', '..#..', '#####', '#....', '####.', '#....', '#####'],
  Ê: ['..#..', '.#.#.', '#####', '#....', '####.', '#....', '#####'],

  // Digits (classic retro rounded LED look)
  '0': ['.###.', '#...#', '#..##', '#.#.#', '##..#', '#...#', '.###.'],
  '1': ['..#..', '.##..', '..#..', '..#..', '..#..', '..#..', '.###.'],
  '2': ['.###.', '#...#', '....#', '..##.', '.#...', '#....', '#####'],
  '3': ['####.', '....#', '....#', '.###.', '....#', '....#', '####.'],
  '4': ['...#.', '..##.', '.#.#.', '#..#.', '#####', '...#.', '...#.'],
  '5': ['#####', '#....', '####.', '....#', '....#', '#...#', '.###.'],
  '6': ['.###.', '#....', '####.', '#...#', '#...#', '#...#', '.###.'],
  '7': ['#####', '....#', '...#.', '..#..', '.#...', '.#...', '.#...'],
  '8': ['.###.', '#...#', '#...#', '.###.', '#...#', '#...#', '.###.'],
  '9': ['.###.', '#...#', '#...#', '.####', '....#', '...#.', '.##..'],

  // Punctuation & Board specials
  '-': ['.....', '.....', '.....', '.###.', '.....', '.....', '.....'],
  '_': ['.....', '.....', '.....', '.....', '.....', '.....', '#####'],
  // Fast Money double-line placeholder bar (matches reference Image 3!)
  '=': ['.....', '.....', '#####', '.....', '#####', '.....', '.....'],
  // Fast Money unrevealed score checkerboard pattern (matches reference Image 3!)
  '░': ['#.#.#', '.#.#.', '#.#.#', '.#.#.', '#.#.#', '.#.#.', '#.#.#'],
  // Retro illuminated block bar for Versi 4 unrevealed answer rows (Opryland07 look)
  '▓': ['#####', '#####', '#####', '#####', '#####', '#####', '#####'],
  // Subtle single dash placeholder for unrevealed main-board slots
  '·': ['.....', '.....', '.....', '..#..', '.....', '.....', '.....'],
  '.': ['.....', '.....', '.....', '.....', '.....', '..#..', '..#..'],
  ',': ['.....', '.....', '.....', '.....', '..#..', '..#..', '.#...'],
  ':': ['.....', '..#..', '..#..', '.....', '..#..', '..#..', '.....'],
  '!': ['..#..', '..#..', '..#..', '..#..', '..#..', '.....', '..#..'],
  '?': ['.###.', '#...#', '....#', '..##.', '..#..', '.....', '..#..'],
  '/': ['....#', '....#', '...#.', '..#..', '.#...', '#....', '#....'],
  "'": ['..#..', '..#..', '.#...', '.....', '.....', '.....', '.....'],
  '"': ['.#.#.', '.#.#.', '.....', '.....', '.....', '.....', '.....'],
  '&': ['.##..', '#..#.', '.##..', '.###.', '#..#.', '#..#.', '.##.#'],
  '(': ['...#.', '..#..', '.#...', '.#...', '.#...', '..#..', '...#.'],
  ')': ['.#...', '..#..', '...#.', '...#.', '...#.', '..#..', '.#...'],
  '%': ['##..#', '##.#.', '...#.', '..#..', '.#...', '.#.##', '#..##'],
  '+': ['.....', '..#..', '..#..', '#####', '..#..', '..#..', '.....'],
  '×': ['.....', '#...#', '.#.#.', '..#..', '.#.#.', '#...#', '.....'],
};

export function getGlyph(ch: string): string[] {
  const upper = ch.toUpperCase();
  return FONT_5X7[upper] ?? FONT_5X7[' '];
}

// Compute whether a single LED dot (px, py) inside a 3x3-module giant 'X' block is lit.
// Matches the exact iconic tapered Familiada hourglass X seen in reference Image 2.
// Local coordinates span: x in [0..14] (3 modules x 5 dots), y in [0..20] (3 modules x 7 dots).
export function isBigXDotLit(mx: number, my: number, dx: number, dy: number): boolean {
  const x = mx * MODULE_COLS + dx; // 0..14
  const y = my * MODULE_ROWS + dy; // 0..20
  const cx = 7; // center x
  const cy = 10; // center y
  const ax = Math.abs(x - cx);
  const ay = Math.abs(y - cy);

  // Tight hourglass center knot (classic Image 2 look)
  if (ay <= 2 && ax <= 2 - Math.floor(ay / 2)) {
    return ay === 0 ? ax <= 1 : ax <= 1;
  }

  // Four crisp wedge arms matching Image 2 (thick outer corner triangles tapering toward center)
  // Using a diagonal ratio adjusted for module aspect ratio (21 tall vs 15 wide)
  const expectedX = (ay / 10) * 7;
  const distFromDiag = Math.abs(ax - expectedX);
  const thickness = 1.65 + (ay / 10) * 1.45;

  // Keep a small gap vertically right in the middle of the outer triangles (authentic Image 2 silhouette)
  if (distFromDiag <= thickness && ax >= 0 && ay >= 1) {
    return true;
  }

  return false;
}

export function getStrikeXStartRows(strikes: number): number[] {
  if (strikes <= 0) return [];
  if (strikes === 1) return [3];
  if (strikes === 2) return [1, 5];
  return [1, 4, 7]; // Baris 2..10 (rows 1..9)
}

export function getStrikeRowElapsed(
  row: number,
  xStarts: number[],
  elapsedSec: number,
  stepSec: number = 0.09,
): number {
  if (xStarts.length === 0) return -1;
  const bottomRow = Math.max(...xStarts.map((xr) => xr + 2));
  const orderFromBottom = Math.max(0, bottomRow - row);
  return elapsedSec - orderFromBottom * stepSec;
}

// Returns a 2D boolean grid of size (29 modules * 5) x (10 modules * 7) — wait:
// In Image 1, the giant "FAMILIADA" logo spans rows 2..6 (5 modules high!) across cols 0..28 (29 modules wide).
// Each module is 5 dots wide x 7 dots tall, with dark gaps between modules just like the physical board!
export const LOGO_WIDTH_MODULES = 29;
export const LOGO_HEIGHT_MODULES = 6;

export function isFamiliadaLogoDotLit(
  modCol: number,
  modRow: number,
  dx: number,
  dy: number,
): boolean {
  // We draw in continuous "logical pixel" space matching 29x6 modules
  // (using module coords + intra-module dot coords)
  const x = modCol * 6 + dx; // 0..173 (5 dots + 1 gap unit)
  const y = modRow * 8 + dy; // 0..47 (7 dots + 1 gap unit)

  // Normalized per letter slot (startCol, widthModules, glyphKind)
  // Total: 2+1 + 3+1 + 3+1 + 1+1 + 2+1 + 1+1 + 3+1 + 3+1 + 3 = 29 modules!
  const letters: Array<{ start: number; w: number; kind: string }> = [
    { start: 0, w: 2, kind: 'F' },
    { start: 3, w: 3, kind: 'A' },
    { start: 7, w: 3, kind: 'M' },
    { start: 11, w: 1, kind: 'I' },
    { start: 13, w: 2, kind: 'L' },
    { start: 16, w: 1, kind: 'I' },
    { start: 18, w: 3, kind: 'A' },
    { start: 22, w: 3, kind: 'D' },
    { start: 26, w: 3, kind: 'A' },
  ];

  for (const letter of letters) {
    if (modCol < letter.start || modCol >= letter.start + letter.w) continue;
    const lx = x - letter.start * 6; // local x within letter
    const lw = letter.w * 6 - 1; // total dot width including gaps inside letter
    const lh = LOGO_HEIGHT_MODULES * 8 - 1; // 47
    const stroke = 5; // 1 full module thick vertical bars!
    const hStroke = 6; // crisp horizontal crossbar

    switch (letter.kind) {
      case 'F': {
        // Left vertical bar
        if (lx < stroke) return true;
        // Top horizontal bar
        if (y < hStroke) return true;
        // Middle bar (row 2 = y 16..22)
        if (y >= 16 && y <= 22 && lx < lw) return true;
        return false;
      }
      case 'A': {
        // Chamfered top corners matching Image 1!
        const topCut = y < 8 ? Math.max(0, 7 - y) : 0;
        if (lx < topCut || lx >= lw - topCut) return false;
        // Left & right vertical bars
        if (lx < stroke || lx >= lw - stroke) return true;
        // Top horizontal bar
        if (y < hStroke) return true;
        // Middle bar
        if (y >= 16 && y <= 22) return true;
        return false;
      }
      case 'M': {
        // Left & right full vertical bars
        if (lx < stroke || lx >= lw - stroke) return true;
        // Distinctive center V dip inside top module (modCol === 8, modRow === 0) just like Image 1!
        if (modCol === letter.start + 1 && modRow === 0) {
          const cx = 2; // center dot of middle module
          const dist = Math.abs(dx - cx);
          // V shape pointing downward at bottom of row 0
          const vY = 6 - dist * 1.4;
          if (dy >= Math.floor(vY) && dy <= Math.ceil(vY + 1)) return true;
          return false;
        }
        // Subtle chamfer on outer top corners of M
        return false;
      }
      case 'I': {
        return true; // solid 1-module wide pillar
      }
      case 'L': {
        // Left vertical bar
        if (lx < stroke) return true;
        // Bottom horizontal bar (row 4)
        if (y >= lh - 7) return true;
        return false;
      }
      case 'D': {
        // Chamfered right corners matching Image 1!
        const topCut = y < 8 ? Math.max(0, 7 - y) : 0;
        const botCut = y >= lh - 8 ? Math.max(0, y - (lh - 8)) : 0;
        const rightCut = Math.max(topCut, botCut);
        if (lx >= lw - rightCut) return false;
        // Left vertical bar
        if (lx < stroke) return true;
        // Right vertical bar
        if (lx >= lw - stroke) return true;
        // Top & bottom bars
        if (y < hStroke || y >= lh - 7) return true;
        return false;
      }
    }
  }

  return false;
}

interface GiantTitleLine {
  text: string;
  startRow: number;
  heightModules: number;
  stroke: number;
  hStroke: number;
  gap: number;
  wordGap: number;
  widths: Record<string, number>;
  defaultWidth: number;
}

const SINGLE_LINE_WIDTHS: Record<string, number> = {
  A: 12,
  D: 12,
  E: 10,
  F: 10,
  I: 4,
  L: 9,
  M: 14,
  N: 12,
  O: 12,
  R: 12,
  S: 11,
  T: 12,
  U: 12,
  Y: 12,
  '0': 12,
  '1': 9,
};

const COMPACT_LINE_WIDTHS: Record<string, number> = {
  A: 11,
  D: 11,
  E: 9,
  F: 9,
  I: 3,
  L: 8,
  M: 13,
  N: 11,
  O: 11,
  R: 11,
  S: 10,
  T: 10,
  U: 11,
  Y: 11,
  '0': 11,
  '1': 7,
};

const DOUBLE_LINE_TOP_WIDTHS: Record<string, number> = {
  F: 13,
  A: 15,
  M: 17,
  I: 4,
  L: 12,
  Y: 15,
};

const DOUBLE_LINE_BOT_WIDTHS: Record<string, number> = {
  F: 12,
  O: 14,
  R: 14,
  T: 13,
  U: 14,
  N: 14,
  E: 12,
  S: 13,
};

function getGiantTitleLines(rawTitle: string): GiantTitleLine[] {
  const clean = (rawTitle || 'FAMILIADA').toUpperCase().replace(/\s+/g, ' ').trim();
  if (clean === 'FAMILY FORTUNES') {
    return [
      {
        text: 'FAMILY',
        startRow: 1,
        heightModules: 3,
        stroke: 3,
        hStroke: 3,
        gap: 4,
        wordGap: 8,
        widths: DOUBLE_LINE_TOP_WIDTHS,
        defaultWidth: 12,
      },
      {
        text: 'FORTUNES',
        startRow: 5,
        heightModules: 3,
        stroke: 3,
        hStroke: 3,
        gap: 3,
        wordGap: 6,
        widths: DOUBLE_LINE_BOT_WIDTHS,
        defaultWidth: 12,
      },
    ];
  }

  if (clean === 'FAMILIENDUELL') {
    return [
      {
        text: clean,
        startRow: 2,
        heightModules: 6,
        stroke: 3,
        hStroke: 5,
        gap: 2,
        wordGap: 5,
        widths: COMPACT_LINE_WIDTHS,
        defaultWidth: 9,
      },
    ];
  }

  if (clean.length > 13 && clean.includes(' ')) {
    const words = clean.split(' ');
    const mid = Math.ceil(words.length / 2);
    return [
      {
        text: words.slice(0, mid).join(' '),
        startRow: 1,
        heightModules: 3,
        stroke: 3,
        hStroke: 3,
        gap: 3,
        wordGap: 6,
        widths: DOUBLE_LINE_BOT_WIDTHS,
        defaultWidth: 12,
      },
      {
        text: words.slice(mid).join(' '),
        startRow: 5,
        heightModules: 3,
        stroke: 3,
        hStroke: 3,
        gap: 3,
        wordGap: 6,
        widths: DOUBLE_LINE_BOT_WIDTHS,
        defaultWidth: 12,
      },
    ];
  }

  const isCompact = clean.length >= 12;
  return [
    {
      text: clean,
      startRow: 2,
      heightModules: 6,
      stroke: isCompact ? 3 : 4,
      hStroke: isCompact ? 5 : 6,
      gap: isCompact ? 2 : 2,
      wordGap: isCompact ? 6 : 11,
      widths: isCompact ? COMPACT_LINE_WIDTHS : SINGLE_LINE_WIDTHS,
      defaultWidth: isCompact ? 9 : 11,
    },
  ];
}

export function getGiantTitleRows(rawTitle: string): number[] {
  const clean = (rawTitle || 'FAMILIADA').toUpperCase().replace(/\s+/g, ' ').trim();
  if (clean === 'FAMILIADA') {
    return [2, 3, 4, 5, 6, 7];
  }
  const rows = new Set<number>();
  for (const line of getGiantTitleLines(clean)) {
    for (let r = line.startRow; r < line.startRow + line.heightModules; r++) {
      rows.add(r);
    }
  }
  return Array.from(rows).sort((a, b) => a - b);
}

function isBlockGlyphDotLit(
  ch: string,
  lx: number,
  ly: number,
  lw: number,
  lh: number,
  stroke: number,
  hStroke: number,
): boolean {
  const midY0 = Math.floor((lh - hStroke) / 2);
  const midY1 = midY0 + hStroke - 1;
  const chamfer = Math.max(2, Math.min(5, Math.floor(lh * 0.14)));

  switch (ch) {
    case 'F': {
      if (lx < stroke) return true;
      if (ly < hStroke) return true;
      if (ly >= midY0 && ly <= midY1 && lx < lw - 1) return true;
      return false;
    }
    case 'E': {
      if (lx < stroke) return true;
      if (ly < hStroke || ly >= lh - hStroke) return true;
      if (ly >= midY0 && ly <= midY1 && lx < lw - 1) return true;
      return false;
    }
    case 'L': {
      return lx < stroke || ly >= lh - hStroke;
    }
    case 'I': {
      return true;
    }
    case 'T': {
      if (ly < hStroke) return true;
      const tLeft = Math.floor((lw - stroke) / 2);
      return lx >= tLeft && lx < tLeft + stroke;
    }
    case 'A': {
      const topCut = ly < chamfer ? Math.max(0, chamfer - 1 - ly) : 0;
      if (lx < topCut || lx >= lw - topCut) return false;
      if (lx < stroke || lx >= lw - stroke) return true;
      if (ly < hStroke) return true;
      if (ly >= midY0 && ly <= midY1) return true;
      return false;
    }
    case 'D': {
      const topCut = ly < chamfer ? Math.max(0, chamfer - 1 - ly) : 0;
      const botCut = ly >= lh - chamfer ? Math.max(0, ly - (lh - chamfer)) : 0;
      const rightCut = Math.max(topCut, botCut);
      if (lx >= lw - rightCut) return false;
      if (lx < stroke || lx >= lw - stroke) return true;
      if (ly < hStroke || ly >= lh - hStroke) return true;
      return false;
    }
    case 'O':
    case '0': {
      const topCut = ly < chamfer ? Math.max(0, chamfer - 1 - ly) : 0;
      const botCut = ly >= lh - chamfer ? Math.max(0, ly - (lh - chamfer)) : 0;
      const cut = Math.max(topCut, botCut);
      if (lx < cut || lx >= lw - cut) return false;
      if (lx < stroke || lx >= lw - stroke) return true;
      if (ly < hStroke || ly >= lh - hStroke) return true;
      return false;
    }
    case 'U': {
      const botCut = ly >= lh - chamfer ? Math.max(0, ly - (lh - chamfer)) : 0;
      if (lx < botCut || lx >= lw - botCut) return false;
      if (lx < stroke || lx >= lw - stroke) return true;
      if (ly >= lh - hStroke) return true;
      return false;
    }
    case 'M': {
      if (lx < stroke || lx >= lw - stroke) return true;
      // Classic Familiada centered V notch at the top of M
      const innerLeft = stroke;
      const innerRight = lw - stroke - 1;
      const innerW = innerRight - innerLeft + 1;
      if (innerW <= 0) return false;
      const cx = (lw - 1) / 2;
      const dist = Math.abs(lx - cx);
      const vHeight = Math.max(6, Math.floor(lh * 0.24));
      const vBot = vHeight - Math.floor((dist / Math.max(1, innerW / 2)) * (vHeight * 0.72));
      const thickness = Math.max(2, Math.floor(hStroke * 0.75));
      if (ly >= Math.max(0, vBot - thickness) && ly <= vBot) return true;
      return false;
    }
    case 'N': {
      if (lx < stroke || lx >= lw - stroke) return true;
      const diagStart = stroke * 0.45;
      const diagEnd = lw - 1 - stroke * 0.45;
      const expectedX = diagStart + (ly / Math.max(1, lh - 1)) * (diagEnd - diagStart);
      return Math.abs(lx - expectedX) <= Math.max(1.55, stroke * 0.65);
    }
    case 'R': {
      const topCut = ly < chamfer ? Math.max(0, chamfer - 1 - ly) : 0;
      if (ly < midY1 && lx >= lw - topCut) return false;
      if (lx < stroke) return true;
      if (ly < hStroke) return true;
      if (ly >= midY0 && ly <= midY1 && lx < lw - 1) return true;
      if (ly < midY0 && lx >= lw - stroke) return true;
      if (ly > midY1) {
        const legSpan = Math.max(1, lh - 1 - midY1);
        const startX = Math.max(stroke, Math.floor(lw * 0.42));
        const endX = lw - 1 - stroke * 0.45;
        const expectedX = startX + ((ly - midY1) / legSpan) * (endX - startX);
        if (Math.abs(lx - expectedX) <= Math.max(1.3, stroke * 0.55)) return true;
      }
      return false;
    }
    case 'S': {
      const topCut = ly < chamfer ? Math.max(0, chamfer - 1 - ly) : 0;
      const botCut = ly >= lh - chamfer ? Math.max(0, ly - (lh - chamfer)) : 0;
      if (ly < chamfer && (lx < topCut || lx >= lw - topCut)) return false;
      if (ly >= lh - chamfer && (lx < botCut || lx >= lw - botCut)) return false;
      if (ly < hStroke || ly >= lh - hStroke) return true;
      if (ly >= midY0 && ly <= midY1) return true;
      if (ly < midY0 && lx < stroke) return true;
      if (ly > midY1 && lx >= lw - stroke) return true;
      return false;
    }
    case 'Y': {
      if (ly >= midY0) {
        const sLeft = Math.floor((lw - stroke) / 2);
        return lx >= sLeft && lx < sLeft + stroke;
      }
      const cx = (lw - 1) / 2;
      const progress = ly / Math.max(1, midY0);
      const armOffset = ((lw - stroke) / 2) * (1 - progress);
      const halfThick = Math.max(1.2, stroke * 0.52);
      return (
        Math.abs(lx - (cx - armOffset)) <= halfThick ||
        Math.abs(lx - (cx + armOffset)) <= halfThick
      );
    }
    case '1': {
      const stemLeft = Math.floor((lw - stroke) / 2) + (lw >= 7 ? 1 : 0);
      if (lx >= stemLeft && lx < stemLeft + stroke) return true;
      if (ly >= lh - hStroke) return true;
      if (lx < stemLeft) {
        const slopeY = (stemLeft - lx) * 1.6;
        if (ly >= slopeY && ly <= slopeY + hStroke) return true;
      }
      return false;
    }
    default: {
      const glyph = getGlyph(ch);
      const gx = Math.min(MODULE_COLS - 1, Math.floor((lx / Math.max(1, lw)) * MODULE_COLS));
      const gy = Math.min(MODULE_ROWS - 1, Math.floor((ly / Math.max(1, lh)) * MODULE_ROWS));
      return glyph[gy]?.[gx] === '#';
    }
  }
}

export function isGiantTitleDotLit(
  rawTitle: string,
  modCol: number,
  boardRow: number,
  dx: number,
  dy: number,
): boolean {
  const clean = (rawTitle || 'FAMILIADA').toUpperCase().replace(/\s+/g, ' ').trim();
  if (clean === 'FAMILIADA') {
    if (boardRow < 2 || boardRow > 7) return false;
    return isFamiliadaLogoDotLit(modCol, boardRow - 2, dx, dy);
  }

  const lines = getGiantTitleLines(clean);
  const totalDotsW = LOGO_WIDTH_MODULES * MODULE_COLS; // 145
  const px = modCol * MODULE_COLS + dx;

  for (const line of lines) {
    if (boardRow < line.startRow || boardRow >= line.startRow + line.heightModules) {
      continue;
    }
    const lh = line.heightModules * MODULE_ROWS;
    const py = (boardRow - line.startRow) * MODULE_ROWS + dy;

    const chars = line.text.split('');
    if (chars.length === 0) return false;

    const widths = chars.map((ch) =>
      ch === ' ' ? line.wordGap : line.widths[ch] ?? line.defaultWidth,
    );
    let rawTotal = widths.reduce((sum, w) => sum + w, 0);
    for (let i = 0; i < chars.length - 1; i++) {
      if (chars[i] !== ' ' && chars[i + 1] !== ' ') {
        rawTotal += line.gap;
      }
    }

    const scale = rawTotal > totalDotsW ? totalDotsW / rawTotal : 1;
    const drawnW = rawTotal * scale;
    const offsetX = (totalDotsW - drawnW) / 2;

    let cursor = offsetX;
    for (let i = 0; i < chars.length; i++) {
      const ch = chars[i];
      const cw = widths[i] * scale;
      if (ch !== ' ' && px >= cursor && px < cursor + cw) {
        const lx = Math.min(widths[i] - 1, Math.floor((px - cursor) / scale));
        return isBlockGlyphDotLit(ch, lx, py, widths[i], lh, line.stroke, line.hStroke);
      }
      cursor += cw;
      if (i < chars.length - 1 && ch !== ' ' && chars[i + 1] !== ' ') {
        cursor += line.gap * scale;
      }
    }
    return false;
  }

  return false;
}

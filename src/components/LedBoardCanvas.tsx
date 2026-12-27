import { useEffect, useRef, useState } from 'react';
import {
  MODULE_COLS,
  MODULE_ROWS,
  getGlyph,
  getGiantTitleRows,
  getStrikeRowElapsed,
  getStrikeXStartRows,
  isBigXDotLit,
  isGiantTitleDotLit,
} from '../game/dotMatrixFont';
import {
  DEFAULT_FONT_SETTINGS,
  getCustomGlyph,
  getCustomTitleBitmap,
  isFontFamilyLoaded,
  type CustomFontSettings,
} from '../game/customFont';
import {
  DEFAULT_OPENING_THEME,
  getTotalLabel,
  normalizeBoardVersion,
  type BoardVersion,
  type FastMoneyEntry,
  type GameScreen,
  type OpeningTheme,
  type SurveyAnswer,
  type TeamSide,
  type TeamState,
} from '../game/types';

interface LedBoardCanvasProps {
  screen: GameScreen;
  leftTeam: TeamState;
  rightTeam: TeamState;
  activeTeam: TeamSide;
  // Gameplay props
  answers: SurveyAnswer[];
  revealed: boolean[];
  roundBank: number;
  revealTimestamps: number[];
  strikeFlash: { side: TeamSide; at: number } | null;
  onRowClick?: (index: number) => void;
  // Fast Money props
  fmLeft: FastMoneyEntry[];
  fmRight: FastMoneyEntry[];
  fmTimer: number;
  fmTotal: number;
  fmCenterDisplay: string;
  fmWinnerScore: number;
  fmActiveRow?: number;
  fmActivePlayer?: 1 | 2;
  fmCelebrationAt?: number;
  // Visual props
  screenEnteredAt: number;
  openingTheme?: OpeningTheme;
  fontSettings?: CustomFontSettings;
}

const TOP_TOTAL_COLS = 35; // Full team names row width (matches reference 1/2/3)
const BOARD_COLS = 29; // Central LED matrix columns
const BOARD_ROWS = 10; // Central LED matrix rows
const BOARD_OFFSET_X = (TOP_TOTAL_COLS - BOARD_COLS) / 2; // 3 modules inset on each side

function hexToRgb(hex: string): { r: number; g: number; b: number } {
  const clean = hex.replace('#', '').trim();
  const full = clean.length === 3 ? clean.split('').map((c) => c + c).join('') : clean;
  const num = Number.parseInt(full, 16);
  if (!Number.isFinite(num)) return { r: 238, g: 238, b: 54 };
  return { r: (num >> 16) & 255, g: (num >> 8) & 255, b: num & 255 };
}

function mixWithWhite(hex: string, amount: number): string {
  const { r, g, b } = hexToRgb(hex);
  const mr = Math.round(r + (255 - r) * amount);
  const mg = Math.round(g + (255 - g) * amount);
  const mb = Math.round(b + (255 - b) * amount);
  return `rgb(${mr}, ${mg}, ${mb})`;
}

function hexToRgba(hex: string, alpha: number): string {
  const { r, g, b } = hexToRgb(hex);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

export function LedBoardCanvas({
  screen,
  leftTeam,
  rightTeam,
  activeTeam,
  answers,
  revealed,
  roundBank,
  revealTimestamps,
  strikeFlash,
  onRowClick,
  fmLeft,
  fmRight,
  fmTimer,
  fmTotal,
  fmCenterDisplay,
  fmWinnerScore,
  fmActiveRow = -1,
  fmActivePlayer = 1,
  fmCelebrationAt = 0,
  screenEnteredAt,
  openingTheme = DEFAULT_OPENING_THEME,
  fontSettings = DEFAULT_FONT_SETTINGS,
}: LedBoardCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [hoveredRow, setHoveredRow] = useState<number>(-1);
  const layoutRef = useRef<{
    boardX: number;
    boardY: number;
    cellPitchX: number;
    cellPitchY: number;
    moduleW: number;
    moduleH: number;
  } | null>(null);
  const strikeAnimRef = useRef<{
    leftAt: number;
    rightAt: number;
    lastFlashAt: number;
    prevLeftStrikes: number;
    prevRightStrikes: number;
  }>({
    leftAt: 0,
    rightAt: 0,
    lastFlashAt: 0,
    prevLeftStrikes: 0,
    prevRightStrikes: 0,
  });

  // Use a ref so the RAF loop reads latest props smoothly without restarting
  const stateRef = useRef({
    screen,
    leftTeam,
    rightTeam,
    activeTeam,
    answers,
    revealed,
    roundBank,
    revealTimestamps,
    strikeFlash,
    fmLeft,
    fmRight,
    fmTimer,
    fmTotal,
    fmCenterDisplay,
    fmWinnerScore,
    fmActiveRow,
    fmActivePlayer,
    fmCelebrationAt,
    screenEnteredAt,
    openingTheme,
    fontSettings,
    hoveredRow,
  });

  stateRef.current = {
    screen,
    leftTeam,
    rightTeam,
    activeTeam,
    answers,
    revealed,
    roundBank,
    revealTimestamps,
    strikeFlash,
    fmLeft,
    fmRight,
    fmTimer,
    fmTotal,
    fmCenterDisplay,
    fmWinnerScore,
    fmActiveRow,
    fmActivePlayer,
    fmCelebrationAt,
    screenEnteredAt,
    openingTheme,
    fontSettings,
    hoveredRow,
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;

    const resize = () => {
      const rect = container.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = Math.max(320, Math.floor(rect.width));
      const h = Math.max(180, Math.floor(rect.height));
      const pw = Math.round(w * dpr);
      const ph = Math.round(h * dpr);
      if (canvas.width !== pw || canvas.height !== ph) {
        canvas.width = pw;
        canvas.height = ph;
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const observer = new ResizeObserver(resize);
    observer.observe(container);
    resize();

    // Active theme palette updated each frame inside render()
    let COLOR_DOT_OFF = '#262621';
    let COLOR_DOT_ON = '#eeee36';
    let COLOR_DOT_ON_HOT = '#ffff6a';
    let COLOR_DOT_GLOW = 'rgba(232, 232, 42, 0.52)';
    let COLOR_DOT_FLASH = '#ffff9e';

    const drawModule = (
      x: number,
      y: number,
      mw: number,
      mh: number,
      isLit: (dx: number, dy: number) => boolean,
      onColor: string = COLOR_DOT_ON,
      glow: boolean = true,
      alphaOverride?: number,
    ) => {
      const stepX = mw / MODULE_COLS;
      const stepY = mh / MODULE_ROWS;
      const r = Math.min(stepX, stepY) * 0.39;

      // First pass: dim gray inactive circular dots across all unlit LED positions
      ctx.fillStyle = COLOR_DOT_OFF;
      ctx.beginPath();
      for (let dy = 0; dy < MODULE_ROWS; dy++) {
        const cy = y + (dy + 0.5) * stepY;
        for (let dx = 0; dx < MODULE_COLS; dx++) {
          if (!isLit(dx, dy)) {
            const cx = x + (dx + 0.5) * stepX;
            ctx.moveTo(cx + r, cy);
            ctx.arc(cx, cy, r, 0, Math.PI * 2);
          }
        }
      }
      ctx.fill();

      // Second pass: glowing active yellow LED circular dots
      ctx.save();
      if (glow) {
        ctx.shadowColor = COLOR_DOT_GLOW;
        ctx.shadowBlur = Math.max(3, r * 2.1);
      }
      if (alphaOverride !== undefined) {
        ctx.globalAlpha = alphaOverride;
      }
      ctx.fillStyle = onColor;
      ctx.beginPath();
      for (let dy = 0; dy < MODULE_ROWS; dy++) {
        const cy = y + (dy + 0.5) * stepY;
        for (let dx = 0; dx < MODULE_COLS; dx++) {
          if (isLit(dx, dy)) {
            const cx = x + (dx + 0.5) * stepX;
            ctx.moveTo(cx + r, cy);
            ctx.arc(cx, cy, r, 0, Math.PI * 2);
          }
        }
      }
      ctx.fill();

      // Subtle hot phosphor inner circular core for crisp backlit LED dot look
      ctx.shadowBlur = 0;
      ctx.fillStyle = COLOR_DOT_ON_HOT;
      ctx.beginPath();
      const innerR = r * 0.52;
      for (let dy = 0; dy < MODULE_ROWS; dy++) {
        const cy = y + (dy + 0.5) * stepY;
        for (let dx = 0; dx < MODULE_COLS; dx++) {
          if (isLit(dx, dy)) {
            const cx = x + (dx + 0.5) * stepX;
            ctx.moveTo(cx + innerR, cy);
            ctx.arc(cx, cy, innerR, 0, Math.PI * 2);
          }
        }
      }
      ctx.fill();
      ctx.restore();
    };

    const drawCharModule = (
      x: number,
      y: number,
      mw: number,
      mh: number,
      ch: string,
      glow: boolean,
      onColor: string = COLOR_DOT_ON,
      alphaOverride?: number,
    ) => {
      const fs = stateRef.current.fontSettings;
      const customFamily =
        fs.font && fs.ledMode !== 'bitmap' && isFontFamilyLoaded(fs.font.family)
          ? fs.font.family
          : null;
      const isStructuralGlyph = ch === ' ' || ch === '=' || ch === '░';

      const glyph =
        customFamily && !isStructuralGlyph
          ? getCustomGlyph(ch, customFamily, fs.threshold)
          : getGlyph(ch);
      drawModule(
        x,
        y,
        mw,
        mh,
        (dx, dy) => glyph[dy]?.[dx] === '#',
        onColor,
        glow,
        alphaOverride,
      );
    };

    const render = (now: number) => {
      const s = stateRef.current;
      const theme = s.openingTheme;
      COLOR_DOT_ON = theme.ledColor || '#eeee36';
      COLOR_DOT_OFF =
        theme.offDotColor && theme.offDotColor.toLowerCase() !== '#000000'
          ? theme.offDotColor
          : '#262621';
      COLOR_DOT_ON_HOT = mixWithWhite(COLOR_DOT_ON, 0.42);
      COLOR_DOT_FLASH = mixWithWhite(COLOR_DOT_ON, 0.65);
      COLOR_DOT_GLOW = hexToRgba(COLOR_DOT_ON, 0.52);

      const rect = container.getBoundingClientRect();
      const W = Math.max(320, rect.width);
      const H = Math.max(180, rect.height);

      const version: BoardVersion = normalizeBoardVersion(theme.version);

      const drawFramedScoreBox = (
        bx: number,
        by: number,
        bw: number,
        bh: number,
        scoreStr: string,
        borderColor: string,
        borderWidth: number,
        radius: number,
        isActiveSide: boolean,
        isUrgent: boolean,
        shadowBlur = 12,
      ) => {
        ctx.save();
        ctx.shadowColor = isActiveSide ? hexToRgba(COLOR_DOT_ON, 0.72) : 'rgba(0,0,0,0.62)';
        ctx.shadowBlur = isActiveSide ? 16 : shadowBlur;
        ctx.fillStyle = '#070707';
        ctx.beginPath();
        ctx.roundRect(bx, by, bw, bh, radius);
        ctx.fill();
        ctx.shadowBlur = 0;
        ctx.lineWidth = borderWidth;
        ctx.strokeStyle = isActiveSide ? COLOR_DOT_ON : borderColor;
        ctx.stroke();
        ctx.restore();

        const padBoxX = bw * 0.08;
        const padBoxY = bh * 0.14;
        const innerW = bw - padBoxX * 2;
        const innerH = bh - padBoxY * 2;
        const sPitchX = innerW / 4;
        const sModW = sPitchX * 0.86;
        const sModH = innerH;
        const startX = bx + padBoxX + (sPitchX - sModW) / 2;
        const startY = by + padBoxY;
        for (let i = 0; i < 4; i++) {
          const ch = scoreStr[i] || ' ';
          drawCharModule(
            startX + i * sPitchX,
            startY,
            sModW,
            sModH,
            ch,
            glow,
            isUrgent ? COLOR_DOT_FLASH : COLOR_DOT_ON,
          );
        }
      };

      const drawSideTeamCaption = (
        cx: number,
        cy: number,
        text: string,
        maxW: number,
        isActiveSide: boolean,
        textColor: string,
      ) => {
        if (!text || s.screen === 'OPENING') return;
        ctx.save();
        const fontSize = Math.max(10, Math.min(14, Math.round(H * 0.025)));
        ctx.font = `700 ${fontSize}px ui-monospace, SFMono-Regular, Menlo, monospace`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'top';
        ctx.fillStyle = isActiveSide ? COLOR_DOT_ON : textColor;
        if (isActiveSide && glow) {
          ctx.shadowColor = COLOR_DOT_GLOW;
          ctx.shadowBlur = 6;
        }
        ctx.fillText(text, cx, cy, maxW);
        ctx.restore();
      };

      // Score strings (4-digit max 9999 on all 3 versions)
      const leftScoreStr =
        s.screen === 'OPENING'
          ? '    '
          : s.screen === 'FAST_MONEY'
            ? String(Math.max(0, Math.min(9999, Math.ceil(s.fmTimer)))).padStart(4, ' ')
            : String(Math.max(0, Math.min(9999, s.leftTeam.score))).padStart(4, ' ');

      const centerScoreStr =
        s.screen === 'OPENING'
          ? '    '
          : s.screen === 'FAST_MONEY'
            ? s.fmCenterDisplay.padStart(4, '0').slice(-4)
            : String(Math.max(0, Math.min(9999, s.roundBank))).padStart(4, ' ');

      const rightScoreStr =
        s.screen === 'OPENING'
          ? '    '
          : s.screen === 'FAST_MONEY'
            ? String(Math.max(0, Math.min(9999, s.fmWinnerScore))).padStart(4, ' ')
            : String(Math.max(0, Math.min(9999, s.rightTeam.score))).padStart(4, ' ');

      const isUrgentTimer =
        s.screen === 'FAST_MONEY' && s.fmTimer > 0 && s.fmTimer <= 5 && Math.floor(now / 220) % 2 === 0;
      const leftName = s.leftTeam.name.toUpperCase().slice(0, 15);
      const rightName = s.rightTeam.name.toUpperCase().slice(0, 15);
      const glow = theme.glowEnabled;

      const modGapRatioX = 0.14;
      const modGapRatioY = 0.14;
      let boardX = 0;
      let boardY = 0;
      let cellPitchX = 0;
      let cellPitchY = 0;
      let moduleW = 0;
      let moduleH = 0;

      if (version === 'v1') {
        // ─────────────────────────────────────────
        // VERSI 1: KLASIK (Full-Black LED Bezel)
        // ─────────────────────────────────────────
        ctx.fillStyle = theme.bgColor || '#000000';
        ctx.fillRect(0, 0, W, H);

        const padX = W * 0.018;
        const padY = H * 0.025;
        const availW = W - padX * 2;
        const availH = H - padY * 2;
        const pitchXFromW = availW / TOP_TOTAL_COLS;
        const pitchYRatio = 1.26;
        const totalVerticalPitches = 1.28 + 0.34 + 1.0 + 0.36 + BOARD_ROWS;
        const pitchXFromH = availH / (totalVerticalPitches * pitchYRatio);

        cellPitchX = Math.min(pitchXFromW, pitchXFromH);
        cellPitchY = cellPitchX * pitchYRatio;
        moduleW = cellPitchX * (1 - modGapRatioX);
        moduleH = cellPitchY * (1 - modGapRatioY);

        const gridW = TOP_TOTAL_COLS * cellPitchX;
        const totalGridH = totalVerticalPitches * cellPitchY;
        const originX = (W - gridW) / 2;
        const originY = (H - totalGridH) / 2;

        const scoreRowY = originY;
        const scoreModH = moduleH * 1.18;
        const teamRowY = scoreRowY + cellPitchY * (1.28 + 0.34);
        boardY = teamRowY + cellPitchY * (1.0 + 0.36);
        boardX = originX + BOARD_OFFSET_X * cellPitchX;

        // Draw Left score (cols 0..3)
        for (let i = 0; i < 4; i++) {
          const ch = leftScoreStr[i] || ' ';
          drawCharModule(
            originX + i * cellPitchX,
            scoreRowY,
            moduleW,
            scoreModH,
            ch,
            glow,
            isUrgentTimer ? COLOR_DOT_FLASH : COLOR_DOT_ON,
          );
        }

        // Draw Center score (4 larger & wider modules)
        const centerPitchX = cellPitchX * 1.18;
        const centerModW = moduleW * 1.18;
        const centerModH = scoreModH * 1.1;
        const centerStartX = originX + (gridW - centerPitchX * 4) / 2;
        const centerY = scoreRowY - (centerModH - scoreModH) * 0.25;
        for (let i = 0; i < 4; i++) {
          drawCharModule(
            centerStartX + i * centerPitchX,
            centerY,
            centerModW,
            centerModH,
            centerScoreStr[i] || ' ',
            glow,
          );
        }

        // Draw Right score (cols 31..34)
        for (let i = 0; i < 4; i++) {
          drawCharModule(
            originX + (TOP_TOTAL_COLS - 4 + i) * cellPitchX,
            scoreRowY,
            moduleW,
            scoreModH,
            rightScoreStr[i] || ' ',
            glow,
          );
        }

        // Row 1: Team names
        const teamRowChars = new Array<string>(TOP_TOTAL_COLS).fill(' ');
        for (let i = 0; i < leftName.length; i++) teamRowChars[i] = leftName[i];
        for (let i = 0; i < rightName.length; i++) {
          teamRowChars[TOP_TOTAL_COLS - rightName.length + i] = rightName[i];
        }

        const activeBlink =
          s.screen === 'GAMEPLAY' ? 0.88 + 0.12 * Math.sin(now * 0.0065) : 1;

        for (let c = 0; c < TOP_TOTAL_COLS; c++) {
          const isLeftName = c < leftName.length;
          const isRightName = c >= TOP_TOTAL_COLS - rightName.length;
          const isActiveCell =
            s.screen === 'GAMEPLAY' &&
            ((s.activeTeam === 'left' && isLeftName) ||
              (s.activeTeam === 'right' && isRightName));
          drawCharModule(
            originX + c * cellPitchX,
            teamRowY,
            moduleW,
            moduleH,
            teamRowChars[c],
            glow,
            isActiveCell ? COLOR_DOT_FLASH : COLOR_DOT_ON,
            isActiveCell ? activeBlink : 1,
          );
        }

        if (s.screen === 'GAMEPLAY') {
          const underlineLen =
            s.activeTeam === 'left' ? Math.max(4, leftName.length) : Math.max(4, rightName.length);
          const underlineStart =
            s.activeTeam === 'left' ? 0 : TOP_TOTAL_COLS - underlineLen;
          ctx.save();
          ctx.fillStyle = COLOR_DOT_ON;
          if (glow) {
            ctx.shadowColor = COLOR_DOT_GLOW;
            ctx.shadowBlur = 4;
          }
          ctx.globalAlpha = 0.65;
          ctx.fillRect(
            originX + underlineStart * cellPitchX,
            teamRowY + moduleH + cellPitchY * 0.07,
            underlineLen * cellPitchX - cellPitchX * modGapRatioX,
            Math.max(1.5, cellPitchY * 0.06),
          );
          ctx.restore();
        }
      } else if (version === 'v2') {
        // ─────────────────────────────────────────
        // VERSI 2: OVAL PERAK (Studio Familiada Oval Frame)
        // ─────────────────────────────────────────
        const wallGrad = ctx.createLinearGradient(0, 0, W, H);
        wallGrad.addColorStop(0, '#f34e7c');
        wallGrad.addColorStop(0.5, '#e83d6e');
        wallGrad.addColorStop(1, '#dc3363');
        ctx.fillStyle = wallGrad;
        ctx.fillRect(0, 0, W, H);

        // Soft studio glow behind oval
        const topGlow = ctx.createRadialGradient(W * 0.5, H * 0.1, H * 0.05, W * 0.5, H * 0.5, W * 0.65);
        topGlow.addColorStop(0, 'rgba(255, 195, 210, 0.36)');
        topGlow.addColorStop(1, 'rgba(255, 90, 130, 0)');
        ctx.fillStyle = topGlow;
        ctx.fillRect(0, 0, W, H);

        // Lower studio horizon deck strip
        const deckH = H * 0.055;
        const deckGrad = ctx.createLinearGradient(0, H - deckH, 0, H);
        deckGrad.addColorStop(0, '#f7ece6');
        deckGrad.addColorStop(1, '#d7c5be');
        ctx.fillStyle = deckGrad;
        ctx.fillRect(0, H - deckH, W, deckH);

        const outerW = W * 0.945;
        const outerH = H * 0.9;
        const outerX = (W - outerW) / 2;
        const outerY = H * 0.042;
        const outerR = outerH * 0.49;
        const ringT = Math.min(W * 0.095, H * 0.145);

        // Clip to outer oval and draw metallic segmented bezel
        ctx.save();
        ctx.beginPath();
        ctx.roundRect(outerX, outerY, outerW, outerH, outerR);
        ctx.fillStyle = '#3a3430';
        ctx.fill();
        ctx.clip();

        // Warm metallic ring gradient reflecting pink left/right studio lights
        const ringGrad = ctx.createLinearGradient(outerX, outerY, outerX + outerW, outerY + outerH);
        ringGrad.addColorStop(0, '#5a4340');
        ringGrad.addColorStop(0.28, '#2f2c2a');
        ringGrad.addColorStop(0.5, '#595550');
        ringGrad.addColorStop(0.76, '#6e6d70');
        ringGrad.addColorStop(1, '#9d9fa3');
        ctx.fillStyle = ringGrad;
        ctx.fillRect(outerX, outerY, outerW, outerH);

        // Subtle reddish studio reflection on lower-left and cooler glow on right
        const leftRefl = ctx.createRadialGradient(outerX + outerW * 0.16, outerY + outerH * 0.78, 10, outerX + outerW * 0.16, outerY + outerH * 0.78, outerW * 0.34);
        leftRefl.addColorStop(0, 'rgba(235, 110, 95, 0.48)');
        leftRefl.addColorStop(1, 'rgba(235, 110, 95, 0)');
        ctx.fillStyle = leftRefl;
        ctx.fillRect(outerX, outerY, outerW, outerH);

        const rightRefl = ctx.createRadialGradient(outerX + outerW * 0.86, outerY + outerH * 0.28, 10, outerX + outerW * 0.86, outerY + outerH * 0.28, outerW * 0.32);
        rightRefl.addColorStop(0, 'rgba(225, 232, 245, 0.38)');
        rightRefl.addColorStop(1, 'rgba(225, 232, 245, 0)');
        ctx.fillStyle = rightRefl;
        ctx.fillRect(outerX, outerY, outerW, outerH);

        // Crisp white radial segment dividers across the metallic ring
        ctx.strokeStyle = 'rgba(248, 250, 252, 0.85)';
        ctx.lineWidth = Math.max(1.5, H * 0.004);
        const cx = W / 2;
        const cy = outerY + outerH / 2;
        const dividerAngles = [-2.48, -1.94, -1.2, -0.66, 0.66, 1.2, 1.94, 2.48];
        for (const ang of dividerAngles) {
          ctx.beginPath();
          ctx.moveTo(cx + Math.cos(ang) * (outerW * 0.18), cy + Math.sin(ang) * (outerH * 0.18));
          ctx.lineTo(cx + Math.cos(ang) * (outerW * 0.6), cy + Math.sin(ang) * (outerH * 0.6));
          ctx.stroke();
        }
        ctx.restore();

        // Outer glowing white oval rim
        ctx.save();
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.92)';
        ctx.lineWidth = Math.max(2, H * 0.006);
        ctx.shadowColor = 'rgba(255, 255, 255, 0.5)';
        ctx.shadowBlur = 10;
        ctx.beginPath();
        ctx.roundRect(outerX, outerY, outerW, outerH, outerR);
        ctx.stroke();
        ctx.restore();

        // Inner oval cavity (silver-gray studio recess)
        const innerX = outerX + ringT;
        const innerY = outerY + ringT * 0.88;
        const innerW = outerW - ringT * 2;
        const innerH = outerH - ringT * 1.76;
        const innerR = innerH * 0.48;
        ctx.save();
        ctx.beginPath();
        ctx.roundRect(innerX, innerY, innerW, innerH, innerR);
        const cavGrad = ctx.createRadialGradient(W * 0.5, innerY + innerH * 0.45, innerH * 0.08, W * 0.5, innerY + innerH * 0.5, innerW * 0.62);
        cavGrad.addColorStop(0, '#c7c8c2');
        cavGrad.addColorStop(0.68, '#a6a8a2');
        cavGrad.addColorStop(1, '#7c7e79');
        ctx.fillStyle = cavGrad;
        ctx.fill();
        ctx.clip();

        // Soft cream bottom studio sill inside cavity (matching photo)
        const sillY = innerY + innerH * 0.87;
        const sillGrad = ctx.createLinearGradient(0, sillY, 0, innerY + innerH);
        sillGrad.addColorStop(0, '#eceae2');
        sillGrad.addColorStop(1, '#d5d2c7');
        ctx.fillStyle = sillGrad;
        ctx.fillRect(innerX, sillY, innerW, innerY + innerH - sillY);
        ctx.restore();

        // Crisp glowing white inner oval rim
        ctx.save();
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = Math.max(2.5, H * 0.0085);
        ctx.shadowColor = 'rgba(255, 255, 255, 0.75)';
        ctx.shadowBlur = 12;
        ctx.beginPath();
        ctx.roundRect(innerX, innerY, innerW, innerH, innerR);
        ctx.stroke();
        ctx.restore();

        // Central LED matrix geometry (fits strictly inside silver oval cavity)
        const maxBoardW = innerW * 0.74;
        const maxBoardH = innerH * 0.72;
        const pitchYRatio = 1.24;
        cellPitchX = Math.min(maxBoardW / BOARD_COLS, maxBoardH / (BOARD_ROWS * pitchYRatio));
        cellPitchY = cellPitchX * pitchYRatio;
        moduleW = cellPitchX * 0.86;
        moduleH = cellPitchY * 0.86;
        const matW = BOARD_COLS * cellPitchX;
        const matH = BOARD_ROWS * cellPitchY;
        boardX = (W - matW) / 2;
        boardY = innerY + (innerH * 0.9 - matH) / 2;

        // Black recessed board housing inside oval
        const bPadX = cellPitchX * 0.52;
        const bPadY = cellPitchY * 0.38;
        ctx.save();
        ctx.fillStyle = '#0d0d0b';
        ctx.shadowColor = 'rgba(0,0,0,0.42)';
        ctx.shadowBlur = 14;
        ctx.beginPath();
        ctx.roundRect(boardX - bPadX, boardY - bPadY, matW + bPadX * 2, matH + bPadY * 2, 4);
        ctx.fill();
        ctx.restore();

        // 3 Mounted score boxes ON the oval metallic ring (4 digits up to 9999)
        const sBoxW = Math.min(outerW * 0.145, ringT * 1.48);
        const sBoxH = sBoxW * 0.44;
        const topBoxX = (W - sBoxW) / 2;
        const topBoxY = outerY + ringT * 0.48 - sBoxH * 0.5;
        const leftBoxX = outerX + ringT * 0.06;
        const rightBoxX = outerX + outerW - ringT * 0.06 - sBoxW;
        const sideBoxY = cy - sBoxH / 2;

        drawFramedScoreBox(topBoxX, topBoxY, sBoxW, sBoxH, centerScoreStr, 'rgba(220,220,215,0.4)', 1.5, 3, false, false, 10);
        drawFramedScoreBox(
          leftBoxX,
          sideBoxY,
          sBoxW,
          sBoxH,
          leftScoreStr,
          'rgba(220,220,215,0.4)',
          1.8,
          3,
          s.screen === 'GAMEPLAY' && s.activeTeam === 'left',
          isUrgentTimer,
          10,
        );
        drawFramedScoreBox(
          rightBoxX,
          sideBoxY,
          sBoxW,
          sBoxH,
          rightScoreStr,
          'rgba(220,220,215,0.4)',
          1.8,
          3,
          s.screen === 'GAMEPLAY' && s.activeTeam === 'right',
          false,
          10,
        );

        drawSideTeamCaption(
          leftBoxX + sBoxW / 2,
          sideBoxY + sBoxH + 6,
          leftName,
          sBoxW * 1.1,
          s.screen === 'GAMEPLAY' && s.activeTeam === 'left',
          'rgba(255,255,255,0.88)',
        );
        drawSideTeamCaption(
          rightBoxX + sBoxW / 2,
          sideBoxY + sBoxH + 6,
          rightName,
          sBoxW * 1.1,
          s.screen === 'GAMEPLAY' && s.activeTeam === 'right',
          'rgba(255,255,255,0.88)',
        );
      } else if (version === 'v3') {
        // ─────────────────────────────────────────
        // VERSI 3: MERAH–BIRU (Modern Red-to-Blue Gradient Studio Board)
        // ─────────────────────────────────────────
        const bgGrad = ctx.createLinearGradient(0, 0, W, 0);
        bgGrad.addColorStop(0, '#d93832');
        bgGrad.addColorStop(0.28, '#9f232c');
        bgGrad.addColorStop(0.5, '#2b1b32');
        bgGrad.addColorStop(0.72, '#1d4c8f');
        bgGrad.addColorStop(1, '#2b82da');
        ctx.fillStyle = bgGrad;
        ctx.fillRect(0, 0, W, H);

        // Soft top ambient vignette
        const vGrad = ctx.createLinearGradient(0, 0, 0, H);
        vGrad.addColorStop(0, 'rgba(255,255,255,0.12)');
        vGrad.addColorStop(0.22, 'rgba(0,0,0,0)');
        vGrad.addColorStop(1, 'rgba(0,0,0,0.34)');
        ctx.fillStyle = vGrad;
        ctx.fillRect(0, 0, W, H);

        // Sweeping dark glossy stadium arch track (matches reference photo!)
        const trackPadX = W * 0.015;
        const trackTop = H * 0.045;
        const trackH = H * 0.96;
        const trackR = Math.min(W * 0.14, H * 0.24);
        ctx.save();
        ctx.fillStyle = '#060608';
        ctx.beginPath();
        ctx.roundRect(-trackR * 0.5 + trackPadX, trackTop, W + trackR - trackPadX * 2, trackH, trackR);
        ctx.fill();

        // Thin sweeping outer curve sheen (red left → blue right)
        const trackRimGrad = ctx.createLinearGradient(0, trackTop, W, trackTop);
        trackRimGrad.addColorStop(0, 'rgba(255,140,130,0.45)');
        trackRimGrad.addColorStop(0.5, 'rgba(210,220,240,0.28)');
        trackRimGrad.addColorStop(1, 'rgba(120,195,255,0.45)');
        ctx.strokeStyle = trackRimGrad;
        ctx.lineWidth = Math.max(1.5, H * 0.004);
        ctx.stroke();

        // Inner colored studio cavity inside the sweeping black track
        const bandT = Math.min(W * 0.036, H * 0.072);
        const innerCavGrad = ctx.createLinearGradient(0, 0, W, 0);
        innerCavGrad.addColorStop(0, '#c83430');
        innerCavGrad.addColorStop(0.32, '#7d1e2b');
        innerCavGrad.addColorStop(0.5, '#191426');
        innerCavGrad.addColorStop(0.68, '#17427d');
        innerCavGrad.addColorStop(1, '#2678d0');
        ctx.fillStyle = innerCavGrad;
        ctx.beginPath();
        ctx.roundRect(
          -trackR * 0.5 + trackPadX + bandT,
          trackTop + bandT,
          W + trackR - trackPadX * 2 - bandT * 2,
          trackH - bandT * 1.4,
          Math.max(16, trackR - bandT * 0.6),
        );
        ctx.fill();

        // Secondary dark glossy rib curve inside left/right shoulders
        ctx.strokeStyle = 'rgba(0,0,0,0.42)';
        ctx.lineWidth = Math.max(3, H * 0.012);
        ctx.stroke();

        // Horizontal ribbed studio slats below the board (exact reference look!)
        const slatStartY = H * 0.815;
        for (let i = 0; i < 4; i++) {
          const sy = slatStartY + i * (H * 0.036);
          ctx.fillStyle = 'rgba(0,0,0,0.24)';
          ctx.fillRect(W * 0.08, sy, W * 0.84, Math.max(2, H * 0.012));
          ctx.fillStyle = 'rgba(255,255,255,0.06)';
          ctx.fillRect(W * 0.08, sy + Math.max(2, H * 0.012), W * 0.84, 1);
        }
        ctx.restore();

        // Main LED board geometry (leaves clean side wings for left/right score boxes)
        const maxBoardW = W * 0.61;
        const maxBoardH = H * 0.53;
        const pitchYRatio = 1.24;
        cellPitchX = Math.min(maxBoardW / BOARD_COLS, maxBoardH / (BOARD_ROWS * pitchYRatio));
        cellPitchY = cellPitchX * pitchYRatio;
        moduleW = cellPitchX * 0.86;
        moduleH = cellPitchY * 0.86;
        const matW = BOARD_COLS * cellPitchX;
        const matH = BOARD_ROWS * cellPitchY;
        boardX = (W - matW) / 2;
        boardY = H * 0.51 - matH / 2;

        // Crisp rounded dark board casing with light silver border
        const bPadX = cellPitchX * 0.55;
        const bPadY = cellPitchY * 0.42;
        const bx = boardX - bPadX;
        const by = boardY - bPadY;
        const bw = matW + bPadX * 2;
        const bh = matH + bPadY * 2;
        ctx.save();
        ctx.fillStyle = '#050507';
        ctx.shadowColor = 'rgba(0,0,0,0.58)';
        ctx.shadowBlur = 18;
        ctx.beginPath();
        ctx.roundRect(bx, by, bw, bh, 10);
        ctx.fill();
        ctx.shadowBlur = 0;
        ctx.strokeStyle = 'rgba(222, 232, 246, 0.85)';
        ctx.lineWidth = Math.max(1.8, H * 0.0045);
        ctx.stroke();
        ctx.restore();

        // 3 Score boxes with crisp silver-white borders (4 digits up to 9999)
        const topBoxW = Math.min(W * 0.145, bw * 0.24);
        const topBoxH = topBoxW * 0.56;
        const topBoxX = (W - topBoxW) / 2;
        const topBoxY = Math.max(H * 0.028, by - topBoxH - H * 0.02);

        const sideSpace = bx - W * 0.025;
        const sideBoxW = Math.min(W * 0.138, sideSpace * 0.86);
        const sideBoxH = sideBoxW * 0.48;
        const leftBoxX = bx - (sideSpace - sideBoxW) / 2 - sideBoxW;
        const rightBoxX = bx + bw + (sideSpace - sideBoxW) / 2;
        const sideBoxY = by + bh * 0.5 - sideBoxH / 2;

        drawFramedScoreBox(
          topBoxX,
          topBoxY,
          topBoxW,
          topBoxH,
          centerScoreStr,
          'rgba(226, 236, 248, 0.88)',
          Math.max(1.6, H * 0.0042),
          7,
          false,
          false,
          14,
        );
        drawFramedScoreBox(
          leftBoxX,
          sideBoxY,
          sideBoxW,
          sideBoxH,
          leftScoreStr,
          'rgba(226, 236, 248, 0.88)',
          Math.max(1.6, H * 0.0042),
          7,
          s.screen === 'GAMEPLAY' && s.activeTeam === 'left',
          isUrgentTimer,
          14,
        );
        drawFramedScoreBox(
          rightBoxX,
          sideBoxY,
          sideBoxW,
          sideBoxH,
          rightScoreStr,
          'rgba(226, 236, 248, 0.88)',
          Math.max(1.6, H * 0.0042),
          7,
          s.screen === 'GAMEPLAY' && s.activeTeam === 'right',
          false,
          14,
        );

        drawSideTeamCaption(
          leftBoxX + sideBoxW / 2,
          sideBoxY + sideBoxH + 8,
          leftName,
          sideBoxW * 1.08,
          s.screen === 'GAMEPLAY' && s.activeTeam === 'left',
          'rgba(255,235,235,0.9)',
        );
        drawSideTeamCaption(
          rightBoxX + sideBoxW / 2,
          sideBoxY + sideBoxH + 8,
          rightName,
          sideBoxW * 1.08,
          s.screen === 'GAMEPLAY' && s.activeTeam === 'right',
          'rgba(230,242,255,0.9)',
        );
      } else if (version === 'v4') {
        // ─────────────────────────────────────────
        // VERSI 4: RETRO BLOK (Opryland07 Vintage Charcoal Grid + Block Bars)
        // ─────────────────────────────────────────
        const bgGrad = ctx.createLinearGradient(0, 0, 0, H);
        bgGrad.addColorStop(0, '#101210');
        bgGrad.addColorStop(0.14, '#1b1d1a');
        bgGrad.addColorStop(0.84, '#171916');
        bgGrad.addColorStop(1, '#090a09');
        ctx.fillStyle = bgGrad;
        ctx.fillRect(0, 0, W, H);

        // Board geometry (wide vintage matrix occupying the center screen)
        const maxBoardW = W * 0.9;
        const maxBoardH = H * 0.72;
        const pitchYRatio = 1.24;
        cellPitchX = Math.min(maxBoardW / BOARD_COLS, maxBoardH / (BOARD_ROWS * pitchYRatio));
        cellPitchY = cellPitchX * pitchYRatio;
        moduleW = cellPitchX * 0.86;
        moduleH = cellPitchY * 0.86;
        const matW = BOARD_COLS * cellPitchX;
        const matH = BOARD_ROWS * cellPitchY;
        boardX = (W - matW) / 2;
        boardY = H * 0.56 - matH / 2;

        // Recessed vintage charcoal housing surrounding the tile grid
        const bPadX = cellPitchX * 0.6;
        const bPadY = cellPitchY * 0.4;
        const bx = boardX - bPadX;
        const by = boardY - bPadY;
        const bw = matW + bPadX * 2;
        const bh = matH + bPadY * 2;
        ctx.save();
        ctx.fillStyle = '#20221e';
        ctx.fillRect(bx, by, bw, bh);
        ctx.strokeStyle = '#383b34';
        ctx.lineWidth = Math.max(2, H * 0.006);
        ctx.strokeRect(bx, by, bw, bh);
        ctx.restore();

        // Brushed metallic top header bar housing 3 retro score boxes (max 9999)
        const topBarH = Math.max(H * 0.115, by - H * 0.03);
        const topBarY = Math.max(H * 0.015, by - topBarH - 2);
        const topBarW = bw * 0.62;
        const topBarX = (W - topBarW) / 2;
        ctx.save();
        const barGrad = ctx.createLinearGradient(0, topBarY, 0, topBarY + topBarH);
        barGrad.addColorStop(0, '#5a5b54');
        barGrad.addColorStop(0.5, '#3b3d37');
        barGrad.addColorStop(1, '#262823');
        ctx.fillStyle = barGrad;
        ctx.fillRect(topBarX, topBarY, topBarW, topBarH);
        ctx.strokeStyle = '#6c6f66';
        ctx.lineWidth = 2;
        ctx.strokeRect(topBarX, topBarY, topBarW, topBarH);
        ctx.restore();

        const sBoxH = topBarH * 0.72;
        const sBoxW = Math.min(topBarW * 0.25, sBoxH * 2.45);
        const sBoxY = topBarY + (topBarH - sBoxH) / 2;
        const cBoxX = (W - sBoxW) / 2;
        const lBoxX = topBarX + topBarW * 0.05;
        const rBoxX = topBarX + topBarW - topBarW * 0.05 - sBoxW;

        drawFramedScoreBox(
          lBoxX,
          sBoxY,
          sBoxW,
          sBoxH,
          leftScoreStr,
          '#6a6e64',
          1.8,
          2,
          s.screen === 'GAMEPLAY' && s.activeTeam === 'left',
          isUrgentTimer,
          0,
        );
        drawFramedScoreBox(cBoxX, sBoxY, sBoxW, sBoxH, centerScoreStr, '#84887d', 2, 2, false, false, 0);
        drawFramedScoreBox(
          rBoxX,
          sBoxY,
          sBoxW,
          sBoxH,
          rightScoreStr,
          '#6a6e64',
          1.8,
          2,
          s.screen === 'GAMEPLAY' && s.activeTeam === 'right',
          false,
          0,
        );

        // Subtle physical tile outlines behind every 5x7 cell in Versi 4
        ctx.save();
        ctx.strokeStyle = '#2d302a';
        ctx.lineWidth = 1;
        for (let r = 0; r < BOARD_ROWS; r++) {
          for (let c = 0; c < BOARD_COLS; c++) {
            ctx.strokeRect(boardX + c * cellPitchX, boardY + r * cellPitchY, moduleW, moduleH);
          }
        }
        ctx.restore();

        drawSideTeamCaption(
          lBoxX + sBoxW / 2,
          by + bh + 6,
          leftName,
          sBoxW * 1.35,
          s.screen === 'GAMEPLAY' && s.activeTeam === 'left',
          'rgba(220,224,205,0.85)',
        );
        drawSideTeamCaption(
          rBoxX + sBoxW / 2,
          by + bh + 6,
          rightName,
          sBoxW * 1.35,
          s.screen === 'GAMEPLAY' && s.activeTeam === 'right',
          'rgba(220,224,205,0.85)',
        );
      } else {
        // ─────────────────────────────────────────
        // VERSI 5: BIRU KLASIK (Classic Royal Blue Rectangular Board)
        // ─────────────────────────────────────────
        const blueGrad = ctx.createLinearGradient(0, 0, W, H);
        blueGrad.addColorStop(0, '#0068f0');
        blueGrad.addColorStop(0.5, '#005fe2');
        blueGrad.addColorStop(1, '#004ec4');
        ctx.fillStyle = blueGrad;
        ctx.fillRect(0, 0, W, H);

        // Subtle outer studio bevel frame (matches Classic Blue reference photo!)
        const bevel = Math.max(4, Math.round(H * 0.012));
        ctx.save();
        ctx.strokeStyle = '#479bff';
        ctx.lineWidth = bevel;
        ctx.beginPath();
        ctx.moveTo(0, H);
        ctx.lineTo(0, 0);
        ctx.lineTo(W, 0);
        ctx.stroke();
        ctx.strokeStyle = '#003285';
        ctx.beginPath();
        ctx.moveTo(W, 0);
        ctx.lineTo(W, H);
        ctx.lineTo(0, H);
        ctx.stroke();
        ctx.restore();

        // Main pure-black rectangular matrix centered in the blue panel
        const maxBoardW = W * 0.65;
        const maxBoardH = H * 0.64;
        const pitchYRatio = 1.24;
        cellPitchX = Math.min(maxBoardW / BOARD_COLS, maxBoardH / (BOARD_ROWS * pitchYRatio));
        cellPitchY = cellPitchX * pitchYRatio;
        moduleW = cellPitchX * 0.86;
        moduleH = cellPitchY * 0.86;
        const matW = BOARD_COLS * cellPitchX;
        const matH = BOARD_ROWS * cellPitchY;
        boardX = (W - matW) / 2;
        boardY = H * 0.525 - matH / 2;

        const bPadX = cellPitchX * 0.42;
        const bPadY = cellPitchY * 0.34;
        const bx = boardX - bPadX;
        const by = boardY - bPadY;
        const bw = matW + bPadX * 2;
        const bh = matH + bPadY * 2;

        // Sharp black rectangular matrix recess with crisp dark-blue inner shadow
        ctx.save();
        ctx.fillStyle = '#000000';
        ctx.fillRect(bx, by, bw, bh);
        ctx.strokeStyle = '#002c78';
        ctx.lineWidth = Math.max(2, H * 0.006);
        ctx.strokeRect(bx, by, bw, bh);
        ctx.restore();

        // Subtle crisp dark grid lines between 5x7 modules (iconic Classic Blue look!)
        ctx.save();
        ctx.strokeStyle = '#1b1d19';
        ctx.lineWidth = 1;
        for (let r = 0; r <= BOARD_ROWS; r++) {
          const gy = boardY + r * cellPitchY - cellPitchY * 0.07;
          ctx.beginPath();
          ctx.moveTo(boardX - 2, gy);
          ctx.lineTo(boardX + matW + 2, gy);
          ctx.stroke();
        }
        for (let c = 0; c <= BOARD_COLS; c++) {
          const gx = boardX + c * cellPitchX - cellPitchX * 0.07;
          ctx.beginPath();
          ctx.moveTo(gx, boardY - 2);
          ctx.lineTo(gx, boardY + matH + 2);
          ctx.stroke();
        }
        ctx.restore();

        // 3 Sharp black rectangular score boxes recessed into the blue wings (max 9999)
        const sideSpace = bx - W * 0.018;
        const sideBoxW = Math.min(W * 0.145, sideSpace * 0.88);
        const sideBoxH = sideBoxW * 0.48;
        const leftBoxX = bx - (sideSpace - sideBoxW) / 2 - sideBoxW;
        const rightBoxX = bx + bw + (sideSpace - sideBoxW) / 2;
        const sideBoxY = by + bh * 0.5 - sideBoxH / 2;

        const topBoxW = sideBoxW * 1.04;
        const topBoxH = Math.min(sideBoxH * 1.05, Math.max(28, by - H * 0.036));
        const topBoxX = (W - topBoxW) / 2;
        const topBoxY = Math.max(H * 0.018, (by - topBoxH) / 2);

        drawFramedScoreBox(topBoxX, topBoxY, topBoxW, topBoxH, centerScoreStr, '#002a74', 2.5, 2, false, false, 0);
        drawFramedScoreBox(
          leftBoxX,
          sideBoxY,
          sideBoxW,
          sideBoxH,
          leftScoreStr,
          '#002a74',
          2.5,
          2,
          s.screen === 'GAMEPLAY' && s.activeTeam === 'left',
          isUrgentTimer,
          0,
        );
        drawFramedScoreBox(
          rightBoxX,
          sideBoxY,
          sideBoxW,
          sideBoxH,
          rightScoreStr,
          '#002a74',
          2.5,
          2,
          s.screen === 'GAMEPLAY' && s.activeTeam === 'right',
          false,
          0,
        );

        drawSideTeamCaption(
          leftBoxX + sideBoxW / 2,
          sideBoxY + sideBoxH + 8,
          leftName,
          sideBoxW * 1.05,
          s.screen === 'GAMEPLAY' && s.activeTeam === 'left',
          'rgba(235,244,255,0.92)',
        );
        drawSideTeamCaption(
          rightBoxX + sideBoxW / 2,
          sideBoxY + sideBoxH + 8,
          rightName,
          sideBoxW * 1.05,
          s.screen === 'GAMEPLAY' && s.activeTeam === 'right',
          'rgba(235,244,255,0.92)',
        );
      }

      layoutRef.current = {
        boardX,
        boardY,
        cellPitchX,
        cellPitchY,
        moduleW,
        moduleH,
      };

      // ─────────────────────────────────────────
      // CENTER MATRIX: 29 COLS x 10 ROWS
      // ─────────────────────────────────────────
      if (s.screen === 'OPENING') {
        const elapsed = Math.max(0, (now - s.screenEnteredAt) / 1000);
        const anim = theme.animation;
        // Sweep reveals left-to-right on sweep/shimmer modes
        const sweepCol =
          anim === 'sweep' || anim === 'shimmer'
            ? Math.min(BOARD_COLS + 4, elapsed * 36)
            : BOARD_COLS + 4;
        const pulseAlpha =
          anim === 'pulse' ? 0.72 + 0.28 * (0.5 + 0.5 * Math.sin(now * 0.004)) : 1;

        const titleClean = (theme.title || 'FAMILY 100').toUpperCase().replace(/\s+/g, ' ').trim() || 'FAMILY 100';
        const customFamily =
          s.fontSettings.font &&
          s.fontSettings.ledMode !== 'bitmap' &&
          isFontFamilyLoaded(s.fontSettings.font.family)
            ? s.fontSettings.font.family
            : null;
        const subtitleClean = (theme.subtitle || '').toUpperCase().trim().slice(0, BOARD_COLS);
        const subtitlePad = Math.floor((BOARD_COLS - subtitleClean.length) / 2);

        // Optional uploaded-font dot-matrix bitmap across 29x6 modules (145x42 dots)
        const totalDotsW = BOARD_COLS * MODULE_COLS; // 145
        const totalDotsH = 6 * MODULE_ROWS; // 42
        const customTitleBits =
          customFamily && s.fontSettings.ledMode === 'uploaded-dots'
            ? getCustomTitleBitmap(
                titleClean,
                customFamily,
                totalDotsW,
                totalDotsH,
                s.fontSettings.threshold,
              )
            : null;

        const giantRows = customTitleBits ? [2, 3, 4, 5, 6, 7] : getGiantTitleRows(titleClean);
        const giantRowSet = new Set(giantRows);
        const firstGiantRow = giantRows[0] ?? 2;

        // Always enforce circular dot-grid LED rendering for the giant Opening title
        const useSmoothTitle = false;

        for (let r = 0; r < BOARD_ROWS; r++) {
          const my = boardY + r * cellPitchY;
          for (let c = 0; c < BOARD_COLS; c++) {
            const mx = boardX + c * cellPitchX;
            if (!useSmoothTitle && giantRowSet.has(r)) {
              const rowOrder = Math.max(0, r - firstGiantRow);
              const rowStartDelay = rowOrder * 0.12;
              const rowElapsed = Math.max(0, elapsed - rowStartDelay);
              if (rowElapsed <= 0) {
                drawCharModule(mx, my, moduleW, moduleH, ' ', false);
                continue;
              }
              const rowSweepCol =
                anim === 'sweep' || anim === 'shimmer'
                  ? Math.min(BOARD_COLS + 4, rowElapsed * 36)
                  : BOARD_COLS + 4;
              const litBeforeSweep = c <= rowSweepCol;
              const isShimmerBand =
                anim === 'shimmer' &&
                elapsed > 1.2 &&
                Math.abs(c - ((elapsed * 9) % (BOARD_COLS + 16) - 8)) < 1.8;

              drawModule(
                mx,
                my,
                moduleW,
                moduleH,
                (dx, dy) =>
                  litBeforeSweep &&
                  (customTitleBits
                    ? customTitleBits[(r - 2) * MODULE_ROWS * totalDotsW + dy * totalDotsW + c * MODULE_COLS + dx] === 1
                    : isGiantTitleDotLit(titleClean, c, r, dx, dy)),
                isShimmerBand ? COLOR_DOT_FLASH : COLOR_DOT_ON,
                glow,
                pulseAlpha,
              );
            } else if (r === 8 && subtitleClean.length > 0) {
              const subIdx = c - subtitlePad;
              const ch = subIdx >= 0 && subIdx < subtitleClean.length ? subtitleClean[subIdx] : ' ';
              drawCharModule(mx, my, moduleW, moduleH, ch, glow && ch !== ' ', COLOR_DOT_ON, pulseAlpha);
            } else {
              // Empty dim modules above/below the giant title
              drawCharModule(mx, my, moduleW, moduleH, ' ', false);
            }
          }
        }

        if (useSmoothTitle && customFamily) {
          const titleBoxX = boardX;
          const titleBoxY = boardY + 2 * cellPitchY;
          const titleBoxW = BOARD_COLS * cellPitchX - cellPitchX * modGapRatioX;
          const titleBoxH = 6 * cellPitchY - cellPitchY * modGapRatioY;
          const revealFrac = Math.max(0, Math.min(1, sweepCol / BOARD_COLS));

          ctx.save();
          ctx.beginPath();
          ctx.rect(titleBoxX, titleBoxY - titleBoxH * 0.15, titleBoxW * revealFrac, titleBoxH * 1.3);
          ctx.clip();

          let fontSize = Math.round(titleBoxH * 0.88);
          ctx.font = `700 ${fontSize}px "${customFamily}", sans-serif`;
          const maxW = titleBoxW * 0.96;
          const measured = ctx.measureText(titleClean).width;
          if (measured > maxW && measured > 0) {
            fontSize = Math.max(16, Math.floor(fontSize * (maxW / measured)));
            ctx.font = `700 ${fontSize}px "${customFamily}", sans-serif`;
          }

          ctx.globalAlpha = pulseAlpha;
          ctx.fillStyle = COLOR_DOT_ON;
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          if (glow) {
            ctx.shadowColor = COLOR_DOT_GLOW;
            ctx.shadowBlur = Math.max(10, titleBoxH * 0.18);
          }
          ctx.fillText(titleClean, titleBoxX + titleBoxW / 2, titleBoxY + titleBoxH * 0.52, maxW);
          ctx.restore();
        }
      } else if (s.screen === 'GAMEPLAY') {
        // Build grid of characters for Gameplay board
        const chars: string[][] = Array.from({ length: BOARD_ROWS }, () =>
          Array<string>(BOARD_COLS).fill(' '),
        );
        const alphas: number[][] = Array.from({ length: BOARD_ROWS }, () =>
          Array<number>(BOARD_COLS).fill(1),
        );

        // Answer rows (3..8 answers): exact 1-row gap before JUMLAH
        // 8 answers -> rows 0..7 (baris 1..8), 3..7 answers -> start at row 1 (baris 2)
        const visibleCount = Math.min(8, s.answers.length);
        const startRow = visibleCount >= 8 ? 0 : 1;
        for (let i = 0; i < visibleCount; i++) {
          const row = startRow + i;
          const ans = s.answers[i];
          const isRev = Boolean(s.revealed[i]);
          const revElapsed = isRev ? Math.max(0, (now - (s.revealTimestamps[i] || 0)) / 1000) : 0;

          // Rank number always visible at col 4
          chars[row][4] = String(i + 1);

          if (isRev) {
            const txt = ans.text.toUpperCase().slice(0, 16);
            const ptsStr = String(ans.points).padStart(2, ' ');
            // Left-to-right LED flip wipe animation (0.38s)
            const revealProgress = Math.min(1, revElapsed / 0.38);
            const visibleCols = Math.floor(revealProgress * 19);

            for (let k = 0; k < 16; k++) {
              if (k <= visibleCols && k < txt.length) {
                chars[row][6 + k] = txt[k];
              }
            }
            if (revealProgress >= 0.85) {
              chars[row][23] = ptsStr[0];
              chars[row][24] = ptsStr[1];
            }
          } else if (version === 'v4') {
            // Versi 4 (Opryland07): retro illuminated yellow-lime dot-grid block bars
            for (let k = 0; k < 16; k++) {
              chars[row][6 + k] = '▓';
              alphas[row][6 + k] = s.hoveredRow === i ? 0.86 : 0.56;
            }
            chars[row][23] = '▓';
            chars[row][24] = '▓';
            alphas[row][23] = s.hoveredRow === i ? 0.86 : 0.56;
            alphas[row][24] = s.hoveredRow === i ? 0.86 : 0.56;
          } else {
            // Unrevealed row: subtle dim dash line (classic Familiada vibe)
            for (let k = 0; k < 13; k++) {
              chars[row][6 + k] = '-';
              alphas[row][6 + k] = s.hoveredRow === i ? 0.65 : 0.25;
            }
            chars[row][23] = '-';
            chars[row][24] = '-';
            alphas[row][23] = s.hoveredRow === i ? 0.65 : 0.25;
            alphas[row][24] = s.hoveredRow === i ? 0.65 : 0.25;
          }
        }

        // Exact 0-indexed row for JUMLAH + round bank total (1-indexed baris):
        // 3 -> 5 (baris 6), 4 -> 6 (baris 7), 5 -> 7 (baris 8), 6 -> 8 (baris 9), 7 & 8 -> 9 (baris 10)
        const subtotalRow = Math.min(9, visibleCount + 2);
        const subtotalWord = getTotalLabel(theme.language);
        for (let i = 0; i < subtotalWord.length; i++) {
          chars[subtotalRow][20 - subtotalWord.length + i] = subtotalWord[i];
        }
        const bankStr = String(Math.max(0, Math.min(9999, s.roundBank))).padStart(4, ' ');
        for (let i = 0; i < 4; i++) {
          chars[subtotalRow][21 + i] = bankStr[i];
        }

        const leftXStarts = getStrikeXStartRows(s.leftTeam.strikes);
        const rightXStarts = getStrikeXStartRows(s.rightTeam.strikes);

        const animTracker = strikeAnimRef.current;
        if (s.leftTeam.strikes === 0) {
          animTracker.leftAt = 0;
        } else if (s.leftTeam.strikes > animTracker.prevLeftStrikes) {
          animTracker.leftAt = s.strikeFlash?.side === 'left' ? s.strikeFlash.at : now;
        }
        if (s.rightTeam.strikes === 0) {
          animTracker.rightAt = 0;
        } else if (s.rightTeam.strikes > animTracker.prevRightStrikes) {
          animTracker.rightAt = s.strikeFlash?.side === 'right' ? s.strikeFlash.at : now;
        }
        if (s.strikeFlash && s.strikeFlash.at !== animTracker.lastFlashAt) {
          animTracker.lastFlashAt = s.strikeFlash.at;
          if (s.strikeFlash.side === 'left') animTracker.leftAt = s.strikeFlash.at;
          else animTracker.rightAt = s.strikeFlash.at;
        }
        animTracker.prevLeftStrikes = s.leftTeam.strikes;
        animTracker.prevRightStrikes = s.rightTeam.strikes;

        const leftStrikeStart = Math.max(animTracker.leftAt, s.screenEnteredAt);
        const rightStrikeStart = Math.max(animTracker.rightAt, s.screenEnteredAt);
        const leftStrikeElapsedSec = Math.max(0, (now - leftStrikeStart) / 1000);
        const rightStrikeElapsedSec = Math.max(0, (now - rightStrikeStart) / 1000);

        const gameplayElapsed = Math.max(0, (now - s.screenEnteredAt) / 1000);

        // Draw all 29x10 modules:
        // - Gameplay rows animate top-to-bottom (baris 1 to 10)
        // - Strike "X" zones animate bottom-to-top one row at a time (baris 10 up to baris 2)
        for (let r = 0; r < BOARD_ROWS; r++) {
          const my = boardY + r * cellPitchY;
          const rowDelay = r * 0.11; // Sequential delay from baris 1 to 10
          const rowElapsed = Math.max(0, gameplayElapsed - rowDelay);
          const isRowLoading = rowElapsed > 0 && rowElapsed < 0.28;

          const leftXElapsed = getStrikeRowElapsed(r, leftXStarts, leftStrikeElapsedSec, 0.09);
          const rightXElapsed = getStrikeRowElapsed(r, rightXStarts, rightStrikeElapsedSec, 0.09);

          for (let c = 0; c < BOARD_COLS; c++) {
            const mx = boardX + c * cellPitchX;

            // Check Left 3x3-module X zone (cols 0..2)
            let isLeftXRow = false;
            let leftXr = 0;
            if (c <= 2) {
              for (const xr of leftXStarts) {
                if (r >= xr && r < xr + 3) {
                  isLeftXRow = true;
                  leftXr = xr;
                  break;
                }
              }
            }
            if (isLeftXRow) {
              if (leftXElapsed <= 0) {
                drawCharModule(mx, my, moduleW, moduleH, ' ', false);
              } else {
                const isXRowLoading = leftXElapsed < 0.22;
                drawModule(
                  mx,
                  my,
                  moduleW,
                  moduleH,
                  (dx, dy) => isBigXDotLit(c, r - leftXr, dx, dy),
                  isXRowLoading ? COLOR_DOT_FLASH : COLOR_DOT_ON,
                  glow,
                );
              }
              continue;
            }

            // Check Right 3x3-module X zone (cols 26..28)
            let isRightXRow = false;
            let rightXr = 0;
            if (c >= 26) {
              for (const xr of rightXStarts) {
                if (r >= xr && r < xr + 3) {
                  isRightXRow = true;
                  rightXr = xr;
                  break;
                }
              }
            }
            if (isRightXRow) {
              if (rightXElapsed <= 0) {
                drawCharModule(mx, my, moduleW, moduleH, ' ', false);
              } else {
                const isXRowLoading = rightXElapsed < 0.22;
                drawModule(
                  mx,
                  my,
                  moduleW,
                  moduleH,
                  (dx, dy) => isBigXDotLit(c - 26, r - rightXr, dx, dy),
                  isXRowLoading ? COLOR_DOT_FLASH : COLOR_DOT_ON,
                  glow,
                );
              }
              continue;
            }

            if (rowElapsed <= 0) {
              drawCharModule(mx, my, moduleW, moduleH, ' ', false);
              continue;
            }

            // Subtle hover highlight indicator on unrevealed clickable row
            const isHoverRow =
              r >= startRow &&
              r < startRow + visibleCount &&
              s.hoveredRow === r - startRow;
            const ch = chars[r][c];
            const cellColor =
              isRowLoading || (isHoverRow && ch !== ' ' && alphas[r][c] < 1)
                ? COLOR_DOT_FLASH
                : COLOR_DOT_ON;
            drawCharModule(
              mx,
              my,
              moduleW,
              moduleH,
              ch,
              glow && alphas[r][c] > 0.5,
              cellColor,
              alphas[r][c],
            );
          }
        }
      } else {
        // ─────────────────────────────────────────
        // FAST MONEY (Matches Reference Image 3!)
        // ─────────────────────────────────────────
        const chars: string[][] = Array.from({ length: BOARD_ROWS }, () =>
          Array<string>(BOARD_COLS).fill(' '),
        );
        const alphas: number[][] = Array.from({ length: BOARD_ROWS }, () =>
          Array<number>(BOARD_COLS).fill(1),
        );

        const isCelebrating = s.fmCelebrationAt > 0 && now - s.fmCelebrationAt < 4500;

        for (let i = 0; i < 5; i++) {
          const row = 2 + i;
          const leftEntry = s.fmLeft[i];
          const rightEntry = s.fmRight[i];

          // Left Answer text (cols 0..10, 11 modules)
          if (leftEntry?.revealedText && leftEntry.answerText) {
            const txt = leftEntry.answerText.toUpperCase().slice(0, 11);
            for (let k = 0; k < 11; k++) {
              chars[row][k] = k < txt.length ? txt[k] : ' ';
            }
          } else {
            for (let k = 0; k < 11; k++) {
              chars[row][k] = '=';
              if (s.fmActiveRow === i && s.fmActivePlayer === 1) {
                alphas[row][k] = 0.72 + 0.28 * Math.sin(now * 0.009);
              }
            }
          }

          // Left Score (cols 12..13, 2 modules) — checkerboard '░' until revealed!
          if (leftEntry?.revealedScore) {
            const sc = String(Math.max(0, Math.min(99, leftEntry.points))).padStart(2, ' ');
            chars[row][12] = sc[0];
            chars[row][13] = sc[1];
          } else {
            chars[row][12] = '░';
            chars[row][13] = '░';
          }

          // Right Score (cols 15..16, 2 modules) — checkerboard '░' until revealed!
          if (rightEntry?.revealedScore) {
            const sc = String(Math.max(0, Math.min(99, rightEntry.points))).padStart(2, ' ');
            chars[row][15] = sc[0];
            chars[row][16] = sc[1];
          } else {
            chars[row][15] = '░';
            chars[row][16] = '░';
          }

          // Right Answer text (cols 18..28, 11 modules)
          if (rightEntry?.revealedText && rightEntry.answerText) {
            const txt = rightEntry.answerText.toUpperCase().slice(0, 11);
            const pad = 11 - txt.length;
            for (let k = 0; k < 11; k++) {
              chars[row][18 + k] = k >= pad ? txt[k - pad] : ' ';
            }
          } else {
            for (let k = 0; k < 11; k++) {
              chars[row][18 + k] = '=';
              if (s.fmActiveRow === i && s.fmActivePlayer === 2) {
                alphas[row][k + 18] = 0.72 + 0.28 * Math.sin(now * 0.009);
              }
            }
          }
        }

        // Row 9 (bottom row): Total label on left-center, total score centered directly below score columns!
        const subtotalWord = getTotalLabel(theme.language);
        for (let i = 0; i < subtotalWord.length; i++) {
          chars[9][11 - subtotalWord.length + i] = subtotalWord[i];
        }
        const totalStr = String(Math.max(0, Math.min(9999, s.fmTotal))).padStart(4, ' ');
        for (let i = 0; i < 4; i++) {
          chars[9][13 + i] = totalStr[i];
        }

        for (let r = 0; r < BOARD_ROWS; r++) {
          const my = boardY + r * cellPitchY;
          for (let c = 0; c < BOARD_COLS; c++) {
            const mx = boardX + c * cellPitchX;
            const ch = chars[r][c];
            const sparkle =
              isCelebrating &&
              ch !== ' ' &&
              Math.sin(now * 0.015 + c * 0.4 + r * 0.6) > 0.35;
            drawCharModule(
              mx,
              my,
              moduleW,
              moduleH,
              ch,
              glow,
              sparkle ? COLOR_DOT_FLASH : COLOR_DOT_ON,
              alphas[r][c],
            );
          }
        }
      }

      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
    };
  }, []);

  const getRowAtPoint = (clientX: number, clientY: number): number => {
    const layout = layoutRef.current;
    const canvas = canvasRef.current;
    if (!layout || !canvas || screen !== 'GAMEPLAY') return -1;
    const rect = canvas.getBoundingClientRect();
    const x = clientX - rect.left;
    const y = clientY - rect.top;
    const col = Math.floor((x - layout.boardX) / layout.cellPitchX);
    const row = Math.floor((y - layout.boardY) / layout.cellPitchY);
    const visibleCount = Math.min(8, answers.length);
    const startRow = visibleCount >= 8 ? 0 : 1;
    if (col >= 3 && col <= 25 && row >= startRow && row < startRow + visibleCount) {
      return row - startRow;
    }
    return -1;
  };

  return (
    <div
      ref={containerRef}
      className="relative w-full aspect-[16/8.6] max-h-[68vh] bg-black select-none overflow-hidden rounded-sm border border-[#1d1d17]"
    >
      <canvas
        ref={canvasRef}
        className={`w-full h-full block ${hoveredRow >= 0 && screen === 'GAMEPLAY' ? 'cursor-pointer' : 'cursor-default'}`}
        onMouseMove={(e) => {
          const r = getRowAtPoint(e.clientX, e.clientY);
          if (r !== hoveredRow) setHoveredRow(r);
        }}
        onMouseLeave={() => setHoveredRow(-1)}
        onClick={(e) => {
          if (screen !== 'GAMEPLAY' || !onRowClick) return;
          const r = getRowAtPoint(e.clientX, e.clientY);
          if (r >= 0) onRowClick(r);
        }}
      />
    </div>
  );
}

export type GameScreen = 'OPENING' | 'GAMEPLAY' | 'FAST_MONEY';

export type TeamSide = 'left' | 'right';

export type ControlTab = 'guess' | 'host' | 'questions';

export interface SurveyAnswer {
  text: string; // Uppercase max ~14 chars for crisp LED board fit
  points: number;
  aliases?: string[]; // Alternative Indonesian words accepted for fuzzy matching
}

export interface SurveyQuestion {
  id: string;
  category: string;
  question: string;
  answers: SurveyAnswer[]; // Up to 6 answers for main board
  isCustom?: boolean;
}

export interface FastMoneyQuestion {
  id: string;
  question: string;
  answers: SurveyAnswer[]; // Ranked survey pool for auto-scoring
}

export interface FastMoneySet {
  id: string;
  title: string;
  questions: FastMoneyQuestion[]; // Exactly 5 questions
}

export interface FastMoneyEntry {
  answerText: string;
  points: number;
  revealedText: boolean;
  revealedScore: boolean;
  isDuplicate: boolean;
}

export interface TeamState {
  name: string;
  score: number;
  strikes: number; // 0..3 in current round
}

export interface LastFeedback {
  type: 'correct' | 'wrong' | 'steal' | 'award' | 'duplicate' | 'info';
  message: string;
  timestamp: number;
}

export type OpeningAnimation = 'sweep' | 'shimmer' | 'pulse' | 'static';

export type BoardLanguage =
  | 'id'
  | 'en-US'
  | 'en-GB'
  | 'de'
  | 'pl'
  | 'ban'
  | 'btk'
  | 'jv'
  | 'su'
  | 'min';

export interface LanguageOption {
  id: BoardLanguage;
  label: string;
  title: string;
  totalLabel: string;
  scoreLabel: string;
  pointsLabel: string;
}

export const BOARD_LANGUAGES: LanguageOption[] = [
  { id: 'id', label: 'Indonesia', title: 'FAMILY 100', totalLabel: 'JUMLAH', scoreLabel: 'SKOR', pointsLabel: 'poin' },
  { id: 'en-US', label: 'Inggris Amerika', title: 'FAMILY FEUD', totalLabel: 'TOTAL', scoreLabel: 'SCORE', pointsLabel: 'pts' },
  { id: 'en-GB', label: 'Inggris British', title: 'FAMILY FORTUNES', totalLabel: 'TOTAL', scoreLabel: 'SCORE', pointsLabel: 'pts' },
  { id: 'de', label: 'Jerman', title: 'FAMILIENDUELL', totalLabel: 'SUMME', scoreLabel: 'PUNKTE', pointsLabel: 'Pkt' },
  { id: 'pl', label: 'Polandia', title: 'FAMILIADA', totalLabel: 'SUMA', scoreLabel: 'WYNIK', pointsLabel: 'pkt' },
  { id: 'ban', label: 'Bali', title: 'FAMILY 100', totalLabel: 'SAMIANÉ', scoreLabel: 'NILAI', pointsLabel: 'nilai' },
  { id: 'btk', label: 'Batak', title: 'FAMILY 100', totalLabel: 'LONSAM', scoreLabel: 'NILAI', pointsLabel: 'poin' },
  { id: 'jv', label: 'Jawa', title: 'FAMILY 100', totalLabel: 'TOTALNE', scoreLabel: 'BIJI', pointsLabel: 'biji' },
  { id: 'su', label: 'Sunda', title: 'FAMILY 100', totalLabel: 'JUMLAHNA', scoreLabel: 'PEUNTEUN', pointsLabel: 'peunteun' },
  { id: 'min', label: 'Padang', title: 'FAMILY 100', totalLabel: 'JUMLAHNYO', scoreLabel: 'NILAI', pointsLabel: 'poin' },
];

export function normalizeBoardLanguage(raw?: string): BoardLanguage {
  if (raw === 'en') return 'en-US';
  if (BOARD_LANGUAGES.some((item) => item.id === raw)) {
    return raw as BoardLanguage;
  }
  return 'id';
}

export function getTotalLabel(lang?: BoardLanguage | string): string {
  const normalized = normalizeBoardLanguage(lang);
  return BOARD_LANGUAGES.find((item) => item.id === normalized)?.totalLabel ?? 'JUMLAH';
}

export function getDefaultTitle(lang?: BoardLanguage | string): string {
  const normalized = normalizeBoardLanguage(lang);
  return BOARD_LANGUAGES.find((item) => item.id === normalized)?.title ?? 'FAMILY 100';
}

export function getScoreLabel(lang?: BoardLanguage | string): string {
  const normalized = normalizeBoardLanguage(lang);
  return BOARD_LANGUAGES.find((item) => item.id === normalized)?.scoreLabel ?? 'SKOR';
}

export function getPointsLabel(lang?: BoardLanguage | string): string {
  const normalized = normalizeBoardLanguage(lang);
  return BOARD_LANGUAGES.find((item) => item.id === normalized)?.pointsLabel ?? 'poin';
}

export type BoardVersion = 'v1' | 'v2' | 'v3' | 'v4' | 'v5';

export interface BoardVersionOption {
  id: BoardVersion;
  label: string;
  desc: string;
}

export const BOARD_VERSIONS: BoardVersionOption[] = [
  { id: 'v1', label: 'Versi 1', desc: 'Klasik' },
  { id: 'v2', label: 'Versi 2', desc: 'Oval Perak' },
  { id: 'v3', label: 'Versi 3', desc: 'Merah–Biru' },
  { id: 'v4', label: 'Versi 4', desc: 'Retro Blok' },
  { id: 'v5', label: 'Versi 5', desc: 'Biru Klasik' },
];

export function normalizeBoardVersion(raw?: string): BoardVersion {
  if (raw === 'v2' || raw === 'v3' || raw === 'v4' || raw === 'v5') return raw;
  return 'v1';
}

export interface OpeningTheme {
  title: string; // Regional giant LED logo: FAMILY 100, FAMILY FEUD, FAMILY FORTUNES, FAMILIENDUELL, FAMILIADA
  subtitle: string; // Optional short line below title (row 9)
  ledColor: string; // Hex color of lit LEDs (default #eeee36)
  bgColor: string; // Hex background bezel color (default #000000)
  offDotColor: string; // Hex color of unlit dim LED dots
  animation: OpeningAnimation;
  glowEnabled: boolean;
  language?: BoardLanguage;
  version?: BoardVersion;
}

export const DEFAULT_OPENING_THEME: OpeningTheme = {
  title: 'FAMILY 100',
  subtitle: '',
  ledColor: '#eeee36',
  bgColor: '#000000',
  offDotColor: '#262621',
  animation: 'shimmer',
  glowEnabled: true,
  language: 'id',
  version: 'v1',
};

export type RoundMultiplier = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10;

export const ALL_ROUND_MULTIPLIERS: RoundMultiplier[] = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
export const RANDOM_ROUND_MULTIPLIERS: RoundMultiplier[] = [4, 5, 6, 7, 8, 9, 10];

export function rollRandomMultiplier(rng: () => number = Math.random): RoundMultiplier {
  const raw = Math.floor(rng() * RANDOM_ROUND_MULTIPLIERS.length);
  const idx = Math.max(0, Math.min(RANDOM_ROUND_MULTIPLIERS.length - 1, raw));
  return RANDOM_ROUND_MULTIPLIERS[idx];
}

export function getRoundMultiplier(
  roundNum: number,
  rng: () => number = Math.random,
): RoundMultiplier {
  if (roundNum <= 2) return 1; // Ronde 1 & 2: Single Point
  if (roundNum === 3) return 2; // Ronde 3: Double Points
  if (roundNum === 4) return 2; // Ronde 4: Double / Triple Points
  if (roundNum === 5 || roundNum === 6) return 3; // Ronde 5 & 6: Triple Points
  return rollRandomMultiplier(rng); // Ronde 7 dst: Random 4x..10x
}

export function getMultiplierLabel(mult: RoundMultiplier): string {
  if (mult === 1) return 'Single Point';
  if (mult === 2) return 'Double Points';
  if (mult === 3) return 'Triple Points';
  return 'Bonus Points';
}

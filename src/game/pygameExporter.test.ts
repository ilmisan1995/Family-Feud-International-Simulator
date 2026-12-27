import test from 'node:test';
import assert from 'node:assert/strict';
import { generatePygameScript } from './pygameExporter';
import {
  FONT_5X7,
  MODULE_COLS,
  MODULE_ROWS,
  getGiantTitleRows,
  getStrikeRowElapsed,
  getStrikeXStartRows,
  isGiantTitleDotLit,
} from './dotMatrixFont';
import {
  getFastMoneySetsForLanguage,
  getQuestionsForLanguage,
} from './localizedData';
import {
  BOARD_LANGUAGES,
  BOARD_VERSIONS,
  DEFAULT_OPENING_THEME,
  RANDOM_ROUND_MULTIPLIERS,
  getDefaultTitle,
  getMultiplierLabel,
  getPointsLabel,
  getRoundMultiplier,
  getScoreLabel,
  getTotalLabel,
  normalizeBoardLanguage,
  normalizeBoardVersion,
  rollRandomMultiplier,
} from './types';

test('board language maps all 5 regional titles, total labels, and score labels', () => {
  assert.equal(getDefaultTitle('id'), 'FAMILY 100');
  assert.equal(getTotalLabel('id'), 'JUMLAH');
  assert.equal(getScoreLabel('id'), 'SKOR');
  assert.equal(getPointsLabel('id'), 'poin');

  assert.equal(getDefaultTitle('en-US'), 'FAMILY FEUD');
  assert.equal(getTotalLabel('en-US'), 'TOTAL');
  assert.equal(getScoreLabel('en-US'), 'SCORE');
  assert.equal(getPointsLabel('en-US'), 'pts');

  assert.equal(getDefaultTitle('en-GB'), 'FAMILY FORTUNES');
  assert.equal(getTotalLabel('en-GB'), 'TOTAL');
  assert.equal(getScoreLabel('en-GB'), 'SCORE');
  assert.equal(getPointsLabel('en-GB'), 'pts');
  assert.equal(BOARD_LANGUAGES.find((l) => l.id === 'en-GB')?.label, 'Inggris British');

  assert.equal(getDefaultTitle('de'), 'FAMILIENDUELL');
  assert.equal(getTotalLabel('de'), 'SUMME');
  assert.equal(getScoreLabel('de'), 'PUNKTE');
  assert.equal(getPointsLabel('de'), 'Pkt');

  assert.equal(getDefaultTitle('pl'), 'FAMILIADA');
  assert.equal(getTotalLabel('pl'), 'SUMA');
  assert.equal(getScoreLabel('pl'), 'WYNIK');
  assert.equal(getPointsLabel('pl'), 'pkt');

  // 5 Indonesian regional languages
  assert.equal(getTotalLabel('ban'), 'SAMIANÉ');
  assert.equal(getScoreLabel('ban'), 'NILAI');
  assert.equal(getTotalLabel('btk'), 'LONSAM');
  assert.equal(getScoreLabel('btk'), 'NILAI');
  assert.equal(getTotalLabel('jv'), 'TOTALNE');
  assert.equal(getScoreLabel('jv'), 'BIJI');
  assert.equal(getTotalLabel('su'), 'JUMLAHNA');
  assert.equal(getScoreLabel('su'), 'PEUNTEUN');
  assert.equal(getTotalLabel('min'), 'JUMLAHNYO');
  assert.equal(getScoreLabel('min'), 'NILAI');
  assert.equal(BOARD_LANGUAGES.length, 10);

  assert.equal(normalizeBoardLanguage('en'), 'en-US');
  assert.equal(normalizeBoardLanguage(undefined), 'id');
  assert.equal(getTotalLabel(undefined), 'JUMLAH');
});

test('localized questions and Fast Money answers fit LED board width and use supported glyphs', () => {
  for (const lang of BOARD_LANGUAGES) {
    const qs = getQuestionsForLanguage(lang.id);
    assert.ok(qs.length >= 6, `${lang.id} should have at least 6 questions`);
    for (const q of qs) {
      assert.ok(q.answers.length >= 3 && q.answers.length <= 8, `${q.id} answer count`);
      const sum = q.answers.reduce((acc, a) => acc + a.points, 0);
      assert.equal(sum, 100, `${q.id} points should sum to 100 (got ${sum})`);
      for (const a of q.answers) {
        assert.ok(a.text.length <= 16, `${q.id} answer too long for LED board: "${a.text}"`);
        for (const ch of a.text.toUpperCase()) {
          assert.ok(ch in FONT_5X7, `Missing LED glyph "${ch}" for ${lang.id} answer "${a.text}"`);
        }
      }
    }

    const fmSets = getFastMoneySetsForLanguage(lang.id);
    assert.ok(fmSets.length >= 1, `${lang.id} should have at least 1 Fast Money set`);
    for (const s of fmSets) {
      assert.equal(s.questions.length, 5, `${s.id} should have 5 questions`);
      for (const fq of s.questions) {
        for (const a of fq.answers) {
          assert.ok(a.text.length <= 11, `${fq.id} FM answer too long: "${a.text}"`);
          for (const ch of a.text.toUpperCase()) {
            assert.ok(ch in FONT_5X7, `Missing FM LED glyph "${ch}" for ${lang.id} "${a.text}"`);
          }
        }
      }
    }
  }
});

test('giant square-grid titles render balanced lit LEDs across left, center, and right', () => {
  const titles = [
    'FAMILY 100',
    'FAMILY FEUD',
    'FAMILY FORTUNES',
    'FAMILIENDUELL',
    'FAMILIADA',
  ];

  for (const title of titles) {
    const rows = getGiantTitleRows(title);
    assert.ok(rows.length > 0, `${title} should have active rows`);
    let leftDots = 0;
    let midDots = 0;
    let rightDots = 0;
    for (const r of rows) {
      for (let c = 0; c < 29; c++) {
        for (let dy = 0; dy < MODULE_ROWS; dy++) {
          for (let dx = 0; dx < MODULE_COLS; dx++) {
            if (isGiantTitleDotLit(title, c, r, dx, dy)) {
              if (c < 10) leftDots++;
              else if (c < 19) midDots++;
              else rightDots++;
            }
          }
        }
      }
    }
    assert.ok(leftDots > 40, `${title} missing left-side LEDs (${leftDots})`);
    assert.ok(midDots > 40, `${title} missing center LEDs (${midDots})`);
    assert.ok(rightDots > 40, `${title} missing right-side LEDs (${rightDots})`);
  }

  assert.deepEqual(getGiantTitleRows('FAMILY FORTUNES'), [1, 2, 3, 5, 6, 7]);
  assert.deepEqual(getGiantTitleRows('FAMILIADA'), [2, 3, 4, 5, 6, 7]);
});

test('strike X rows animate bottom-to-top row by row (baris 10 to baris 2)', () => {
  const threeStrikes = getStrikeXStartRows(3);
  assert.deepEqual(threeStrikes, [1, 4, 7]);
  assert.ok(getStrikeRowElapsed(9, threeStrikes, 0.01, 0.09) > 0);
  assert.ok(getStrikeRowElapsed(8, threeStrikes, 0.01, 0.09) <= 0);
  assert.ok(getStrikeRowElapsed(1, threeStrikes, 0.01, 0.09) <= 0);
  assert.ok(getStrikeRowElapsed(5, threeStrikes, 0.38, 0.09) > 0);
  assert.ok(getStrikeRowElapsed(4, threeStrikes, 0.38, 0.09) <= 0);
  assert.ok(getStrikeRowElapsed(1, threeStrikes, 0.73, 0.09) > 0);
});

test('generatePygameScript outputs complete standalone Pygame game with 5-language banks', () => {
  const code = generatePygameScript({
    leftTeamName: 'TIM MERAH',
    rightTeamName: 'TIM BIRU',
    openingTheme: {
      ...DEFAULT_OPENING_THEME,
      title: 'FAMILIADA',
      subtitle: 'EDISI PYGAME',
      language: 'pl',
    },
  });

  assert.ok(code.includes('import pygame'));
  assert.ok(code.includes('DEFAULT_LEFT_TEAM = "TIM MERAH"'));
  assert.ok(code.includes('DEFAULT_RIGHT_TEAM = "TIM BIRU"'));
  assert.ok(code.includes('THEME_SUBTITLE = "EDISI PYGAME"'));
  assert.ok(code.includes('QUESTIONS_BY_LANG'));
  assert.ok(code.includes('FAST_MONEY_BY_LANG'));
  assert.ok(code.includes('def get_score_label'));
  assert.ok(code.includes('def get_points_label'));
  assert.ok(code.includes('"Inggris British"'));
  assert.ok(code.includes('"FRENCH FRIES"'));
  assert.ok(code.includes('"FISH AND CHIPS"'));
  assert.ok(code.includes('"DÖNER KEBAB"'));
  assert.ok(code.includes('"PIEROGI"'));
  assert.ok(code.includes('"SAMIANÉ"'));
  assert.ok(code.includes('"LONSAM"'));
  assert.ok(code.includes('"TOTALNE"'));
  assert.ok(code.includes('"JUMLAHNA"'));
  assert.ok(code.includes('"JUMLAHNYO"'));
  assert.ok(code.includes('"BABI GULING"'));
  assert.ok(code.includes('"SAKSANG"'));
  assert.ok(code.includes('"GUDEG"'));
  assert.ok(code.includes('"SEBLAK"'));
  assert.ok(code.includes('"RENDANG"'));
  assert.ok(code.includes('def is_familiada_logo_dot_lit'));
  assert.ok(code.includes('def is_giant_title_dot_lit'));
  assert.ok(code.includes('def get_giant_title_rows'));
  assert.ok(code.includes('def get_default_title'));
  assert.ok(code.includes('def normalize_language'));
  assert.ok(code.includes('def is_big_x_dot_lit'));
  assert.ok(code.includes('def get_strike_row_elapsed'));
  assert.ok(code.includes('row_delay = r * 0.11'));
  assert.ok(code.includes('class SynthAudio'));
  assert.ok(code.includes('def toggle_editor'));
  assert.ok(code.includes('def edit_answer_row'));
  assert.ok(code.includes('def adjust_team_score'));
  assert.ok(code.includes('def set_team_score'));
  assert.ok(code.includes('def swap_team_names'));
  assert.ok(code.includes('swap_teams'));
  assert.ok(code.includes('def add_answer_row'));
  assert.ok(code.includes('def remove_answer_row'));
  assert.ok(code.includes('def add_new_question'));
  assert.ok(code.includes('def save_to_file'));
  assert.ok(code.includes('def load_from_file'));
  assert.ok(code.includes('def pick_open_file_dialog'));
  assert.ok(code.includes('def pick_save_file_dialog'));
  assert.ok(code.includes('def handle_editor_key'));
  assert.ok(code.includes('class FontManager'));
  assert.ok(code.includes('def find_familiada_font_path'));
  assert.ok(code.includes('familiada.ttf'));
  assert.ok(code.includes('SFX_SLOTS'));
  assert.ok(code.includes('SOUND_PRESETS'));
  assert.ok(code.includes('def toggle_sfx_panel'));
  assert.ok(code.includes('def play_key'));
  assert.ok(code.includes('THEME_OFF_HEX = "#262621"'));
  assert.ok(code.includes('pygame.draw.circle(surface, lit_color, (cx, cy), radius)'));
  assert.ok(code.includes('pygame.draw.circle(surface, hot_rgb, (cx, cy), inner_r)'));
  assert.ok(code.includes('pygame.draw.circle(surface, off_rgb, (cx, cy), radius)'));
  assert.ok(!code.includes('pygame.draw.rect(surface, lit_color'));
  assert.ok(!code.includes('pygame.draw.rect(surface, off_rgb'));
  assert.ok(code.includes('def get_app_dir'));
  assert.ok(code.includes('def get_bundle_dir'));
  assert.ok(code.includes('_MEIPASS'));
  assert.ok(code.includes('min(9999, game.left_score)'));
  assert.ok(code.includes('min(9999, game.round_bank)'));
  assert.ok(code.includes('min(9999, game.right_score)'));
  assert.ok(code.includes('for i in range(4):'));
  assert.ok(!code.includes('min(999,'));
  assert.ok(code.includes('THEME_LANGUAGE = "pl"'));
  assert.ok(code.includes('def get_total_label'));
  assert.ok(code.includes('"FAMILY 100"'));
  assert.ok(code.includes('"FAMILY FEUD"'));
  assert.ok(code.includes('"FAMILY FORTUNES"'));
  assert.ok(code.includes('"FAMILIENDUELL"'));
  assert.ok(code.includes('"FAMILIADA"'));
  assert.ok(code.includes('"JUMLAH"'));
  assert.ok(code.includes('"TOTAL"'));
  assert.ok(code.includes('"SUMME"'));
  assert.ok(code.includes('"SUMA"'));
  assert.ok(code.includes('random.randint(4, 10)'));
  assert.ok(code.includes('range(1, 11)'));
  assert.ok(code.includes('game.multiplier >= 10'));
  assert.ok(!code.includes('"SUBTOTAL"'));
  assert.ok(code.includes('if __name__ == "__main__":'));
});

test('round multiplier uses 1x-3x for rounds 1-6 and random 4x-10x for round 7+', () => {
  assert.equal(getRoundMultiplier(1), 1);
  assert.equal(getRoundMultiplier(2), 1);
  assert.equal(getRoundMultiplier(3), 2);
  assert.equal(getRoundMultiplier(4), 2);
  assert.equal(getRoundMultiplier(5), 3);
  assert.equal(getRoundMultiplier(6), 3);

  assert.deepEqual(RANDOM_ROUND_MULTIPLIERS, [4, 5, 6, 7, 8, 9, 10]);
  assert.equal(rollRandomMultiplier(() => 0), 4);
  assert.equal(rollRandomMultiplier(() => 0.9999), 10);
  assert.equal(getRoundMultiplier(7, () => 0), 4);
  assert.equal(getRoundMultiplier(12, () => 0.9999), 10);

  const seen = new Set<number>();
  for (let i = 0; i < RANDOM_ROUND_MULTIPLIERS.length; i++) {
    const m = getRoundMultiplier(7 + i, () => (i + 0.1) / RANDOM_ROUND_MULTIPLIERS.length);
    assert.ok(m >= 4 && m <= 10, `Expected 4..10, got ${m}`);
    seen.add(m);
  }
  assert.equal(seen.size, 7);

  assert.equal(getMultiplierLabel(1), 'Single Point');
  assert.equal(getMultiplierLabel(2), 'Double Points');
  assert.equal(getMultiplierLabel(3), 'Triple Points');
  assert.equal(getMultiplierLabel(4), 'Bonus Points');
  assert.equal(getMultiplierLabel(10), 'Bonus Points');
});

test('board versions define v1 Klasik through v5 Biru Klasik across web and Pygame', () => {
  assert.deepEqual(
    BOARD_VERSIONS.map((v) => v.id),
    ['v1', 'v2', 'v3', 'v4', 'v5'],
  );
  assert.equal(normalizeBoardVersion(undefined), 'v1');
  assert.equal(normalizeBoardVersion('v1'), 'v1');
  assert.equal(normalizeBoardVersion('v2'), 'v2');
  assert.equal(normalizeBoardVersion('v3'), 'v3');
  assert.equal(normalizeBoardVersion('v4'), 'v4');
  assert.equal(normalizeBoardVersion('v5'), 'v5');
  assert.equal(normalizeBoardVersion('unknown'), 'v1');
  assert.ok('▓' in FONT_5X7, 'Retro block glyph should exist for Versi 4');

  const py = generatePygameScript({
    openingTheme: { ...DEFAULT_OPENING_THEME, version: 'v5' },
  });
  assert.ok(py.includes('THEME_VERSION = "v5"'));
  assert.ok(py.includes('BOARD_VERSIONS'));
  assert.ok(py.includes('"Oval Perak"'));
  assert.ok(py.includes('"Merah-Biru"'));
  assert.ok(py.includes('"Retro Blok"'));
  assert.ok(py.includes('"Biru Klasik"'));
  assert.ok(py.includes('def set_version'));
  assert.ok(py.includes('def cycle_version'));
  assert.ok(py.includes('pygame.draw.circle(surface, lit_color, (cx, cy), radius)'));
  assert.ok(py.includes('pygame.draw.circle(surface, off_rgb, (cx, cy), radius)'));
});

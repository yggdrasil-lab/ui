import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  APP_THEMES,
  APP_THEME_META,
  THEME_ACTION_TEXT,
  THEME_ACTIVE_TAB,
  THEME_BOTTOM_NAV_ACTIVE,
  THEME_BRAND_BADGE,
  THEME_BUTTON_VARIANT,
  THEME_CALLOUT_BOX,
  THEME_DROPZONE_ACTIVE,
  THEME_FOCUS_BORDER,
  THEME_GLOW_BG,
  THEME_GOAL_GRADIENT,
  THEME_RING_SELECTED,
  THEME_SEGMENT_ACTIVE,
  THEME_TEXT_COLORS,
  THEME_VALUE_COLORS,
  formatRestTime,
} from '../dist/index.js';

const EXPECTED_VARIANTS = ['amber', 'blue', 'emerald', 'purple', 'slate', 'brand'];
const ALLOWED_BUTTON_VARIANTS = new Set(['amber', 'blue', 'emerald', 'secondary', 'brand']);
const HEX_COLOR_RE = /^#[0-9a-f]{6}$/i;

function assertVariantKeys(record, name) {
  assert.deepEqual(Object.keys(record).sort(), [...EXPECTED_VARIANTS].sort(), name);
}

describe('theme metadata', () => {
  it('defines complete, unique metadata for every app theme', () => {
    assert.deepEqual(APP_THEMES, ['default', 'midas', 'kratos', 'kairos', 'odysseus']);
    assert.deepEqual(Object.keys(APP_THEME_META).sort(), [...APP_THEMES].sort());

    const swatches = new Set();
    for (const id of APP_THEMES) {
      const meta = APP_THEME_META[id];
      assert.equal(meta.id, id);
      assert.ok(meta.label.length > 0, `label missing for ${id}`);
      assert.ok(meta.subtitle.length > 0, `subtitle missing for ${id}`);
      assert.match(meta.swatchHex, HEX_COLOR_RE);
      assert.match(meta.secondaryHex, HEX_COLOR_RE);
      swatches.add(meta.swatchHex.toLowerCase());
    }
    assert.equal(swatches.size, APP_THEMES.length);
  });
});

describe('theme variant maps', () => {
  it('populates non-empty class strings for every flat variant record', () => {
    const flatMaps = {
      THEME_TEXT_COLORS,
      THEME_VALUE_COLORS,
      THEME_ACTION_TEXT,
      THEME_BRAND_BADGE,
      THEME_ACTIVE_TAB,
      THEME_BOTTOM_NAV_ACTIVE,
      THEME_GLOW_BG,
      THEME_DROPZONE_ACTIVE,
      THEME_RING_SELECTED,
      THEME_SEGMENT_ACTIVE,
      THEME_FOCUS_BORDER,
    };

    for (const [name, map] of Object.entries(flatMaps)) {
      assertVariantKeys(map, name);
      for (const variant of EXPECTED_VARIANTS) {
        assert.equal(typeof map[variant], 'string', `${name}.${variant}`);
        assert.ok(map[variant].trim().length > 0, `${name}.${variant}`);
      }
    }
  });

  it('populates structured callout, gradient, and button variant maps', () => {
    assertVariantKeys(THEME_CALLOUT_BOX, 'THEME_CALLOUT_BOX');
    assertVariantKeys(THEME_GOAL_GRADIENT, 'THEME_GOAL_GRADIENT');
    assertVariantKeys(THEME_BUTTON_VARIANT, 'THEME_BUTTON_VARIANT');

    for (const variant of EXPECTED_VARIANTS) {
      assert.ok(THEME_CALLOUT_BOX[variant].container.trim().length > 0);
      assert.ok(THEME_CALLOUT_BOX[variant].header.trim().length > 0);
      assert.ok(THEME_GOAL_GRADIENT[variant].eyebrow.trim().length > 0);
      assert.ok(THEME_GOAL_GRADIENT[variant].bar.trim().length > 0);
      assert.ok(ALLOWED_BUTTON_VARIANTS.has(THEME_BUTTON_VARIANT[variant]));
    }
  });
});

describe('formatRestTime', () => {
  it('formats zero, negative, and non-finite durations as 0:00', () => {
    assert.equal(formatRestTime(0), '0:00');
    assert.equal(formatRestTime(-15), '0:00');
    assert.equal(formatRestTime(Number.NaN), '0:00');
    assert.equal(formatRestTime(Number.POSITIVE_INFINITY), '0:00');
    assert.equal(formatRestTime(Number.NEGATIVE_INFINITY), '0:00');
  });

  it('formats seconds, minutes, over-an-hour, and fractional inputs', () => {
    assert.equal(formatRestTime(5), '0:05');
    assert.equal(formatRestTime(45), '0:45');
    assert.equal(formatRestTime(60), '1:00');
    assert.equal(formatRestTime(90), '1:30');
    assert.equal(formatRestTime(600), '10:00');
    assert.equal(formatRestTime(3661), '61:01');
    assert.equal(formatRestTime(59.9), '0:59');
    assert.equal(formatRestTime(0.9), '0:00');
  });
});

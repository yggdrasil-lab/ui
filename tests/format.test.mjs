import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  formatAucklandDate,
  formatAucklandTime,
  formatCurrency,
} from '../dist/index.js';

describe('formatCurrency', () => {
  it('formats defaults, negatives, zero, and positive signs', () => {
    assert.equal(formatCurrency(0), '$0');
    assert.equal(formatCurrency(-0), '$0');
    assert.equal(formatCurrency(1250), '$1,250');
    assert.equal(formatCurrency(-1250), '-$1,250');
    assert.equal(formatCurrency(42, { showPlusSign: true }), '+$42');
    assert.equal(formatCurrency(0, { showPlusSign: true }), '$0');
    assert.equal(formatCurrency(-42, { showPlusSign: true }), '-$42');
  });

  it('handles custom currency, fraction digits, and rounding', () => {
    assert.equal(formatCurrency(1234.5, { minimumFractionDigits: 2 }), '$1,234.50');
    assert.equal(
      formatCurrency(99.95, { currency: 'NZ$', minimumFractionDigits: 2, maximumFractionDigits: 2 }),
      'NZ$99.95'
    );
    assert.equal(
      formatCurrency(1500.4, { currency: 'EUR ', maximumFractionDigits: 0 }),
      'EUR 1,500'
    );
    assert.equal(
      formatCurrency(12.345, { minimumFractionDigits: 0, maximumFractionDigits: 2 }),
      '$12.35'
    );
  });

  it('normalizes non-finite inputs to zero', () => {
    assert.equal(formatCurrency(Number.NaN), '$0');
    assert.equal(formatCurrency(Number.POSITIVE_INFINITY), '$0');
    assert.equal(formatCurrency(Number.NEGATIVE_INFINITY), '$0');
    assert.equal(formatCurrency(Number.NaN, { showPlusSign: true }), '$0');
  });
});

describe('formatAucklandDate', () => {
  it('handles NZDT (UTC+13) date rollover accurately', () => {
    assert.equal(formatAucklandDate(new Date('2026-01-15T10:59:59Z')), '2026-01-15');
    assert.equal(formatAucklandDate(new Date('2026-01-15T11:00:00Z')), '2026-01-16');
  });

  it('handles NZST (UTC+12) date rollover accurately', () => {
    assert.equal(formatAucklandDate(new Date('2026-07-15T11:59:59Z')), '2026-07-15');
    assert.equal(formatAucklandDate(new Date('2026-07-15T12:00:00Z')), '2026-07-16');
  });

  it('returns YYYY-MM-DD when called with default current date', () => {
    assert.match(formatAucklandDate(), /^\d{4}-\d{2}-\d{2}$/);
  });
});

describe('formatAucklandTime', () => {
  it('formats 24-hour NZDT and NZST times with leading zeros', () => {
    assert.equal(formatAucklandTime(new Date('2026-01-15T11:05:00Z')), '00:05');
    assert.equal(formatAucklandTime(new Date('2026-01-15T20:05:00Z')), '09:05');
    assert.equal(formatAucklandTime(new Date('2026-07-15T02:30:00Z')), '14:30');
    assert.equal(formatAucklandTime(new Date('2026-07-15T11:45:00Z')), '23:45');
  });

  it('returns HH:MM when called with default current date', () => {
    assert.match(formatAucklandTime(), /^\d{2}:\d{2}$/);
  });
});

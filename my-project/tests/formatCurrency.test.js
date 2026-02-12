import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { formatPrice, formatRatingLabel } from '../src/utils/formatCurrency.js';

describe('formatCurrency', () => {
  it('formats numeric amounts into currency strings', () => {
    assert.equal(formatPrice(12.5), '$12.50');
    assert.equal(formatPrice('invalid'), '$0.00');
  });

  it('clamps and formats star rating labels', () => {
    assert.equal(formatRatingLabel(4.7), '4.7 / 5.0');
    assert.equal(formatRatingLabel(9), '5.0 / 5.0');
  });
});

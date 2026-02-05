import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import {
  addItemToCart,
  applyPromoDiscount,
  calculateSubtotal,
  countCartItems,
  removeFromCart,
  updateCartQuantity,
} from '../src/utils/cartHelpers.js';

describe('cartHelpers', () => {
  const apple = { id: 'fruit-apple', name: 'Crisp Red Apples', price: 6.25, unit: 'kg' };
  const banana = { id: 'fruit-banana', name: 'Organic Bananas', price: 2.99, unit: 'dozen' };

  it('adds items, increments duplicates, updates quantities, and removes items', () => {
    let cart = addItemToCart([], apple, 2);
    cart = addItemToCart(cart, banana, 1);
    cart = addItemToCart(cart, apple, 1);

    assert.equal(cart.length, 2);
    assert.equal(countCartItems(cart), 4);
    assert.equal(calculateSubtotal(cart), 21.74);

    cart = updateCartQuantity(cart, 'fruit-apple', 0);
    assert.equal(cart.length, 1);
    assert.equal(cart[0].id, 'fruit-banana');

    cart = removeFromCart(cart, 'fruit-banana');
    assert.deepEqual(cart, []);
  });

  it('applies valid promo codes and ignores unknown codes', () => {
    const valid = applyPromoDiscount(100, ' fresh10 ');
    assert.deepEqual(valid, { applied: true, code: 'FRESH10', discount: 10, total: 90 });

    const unknown = applyPromoDiscount(50, 'NONE');
    assert.deepEqual(unknown, { applied: false, code: '', discount: 0, total: 50 });
  });
});

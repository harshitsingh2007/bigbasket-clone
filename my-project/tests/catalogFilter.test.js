import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { GROCERY_ITEMS } from '../src/data/catalog.js';
import { filterCatalogItems, sortCatalogItems } from '../src/utils/catalogFilter.js';

describe('catalogFilter', () => {
  it('filters produce items by search query and category', () => {
    const veggies = filterCatalogItems(GROCERY_ITEMS, '', 'Vegetables');
    assert.equal(veggies.every((item) => item.category === 'Vegetables'), true);
    assert.ok(veggies.length >= 2);

    const search = filterCatalogItems(GROCERY_ITEMS, 'banana', 'All');
    assert.equal(search.length, 1);
    assert.equal(search[0].id, 'fruit-banana');
  });

  it('sorts catalog items by ascending price, descending price, and rating', () => {
    const lowToHigh = sortCatalogItems(GROCERY_ITEMS, 'price-asc');
    assert.ok(lowToHigh[0].price <= lowToHigh[lowToHigh.length - 1].price);

    const highToLow = sortCatalogItems(GROCERY_ITEMS, 'price-desc');
    assert.ok(highToLow[0].price >= highToLow[highToLow.length - 1].price);

    const topRated = sortCatalogItems(GROCERY_ITEMS, 'rating');
    assert.ok(topRated[0].rating >= topRated[topRated.length - 1].rating);
  });
});

import { useMemo, useState } from 'react';
import { useCart } from '../context/CartContext';
import { CATEGORIES, GROCERY_ITEMS } from '../data/catalog';
import { filterCatalogItems, sortCatalogItems } from '../utils/catalogFilter';

export default function ProductGrid() {
  const { addItem, searchQuery, setSearchQuery } = useCart();
  const [category, setCategory] = useState('All');
  const [sortBy, setSortBy] = useState('featured');
  const [recentId, setRecentId] = useState('');

  const items = useMemo(() => {
    const filtered = filterCatalogItems(GROCERY_ITEMS, searchQuery, category);
    return sortCatalogItems(filtered, sortBy);
  }, [searchQuery, category, sortBy]);

  const handleAdd = (product) => {
    addItem(product, 1);
    setRecentId(product.id);
    window.setTimeout(() => {
      setRecentId((curr) => (curr === product.id ? '' : curr));
    }, 1200);
  };

  return (
    <section aria-label="Grocery Catalog" className="mx-auto max-w-6xl px-4 py-10">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <h2 className="text-2xl font-bold text-slate-900">Fresh Produce Catalog</h2>

        <div className="flex flex-wrap items-center gap-3">
          <input
            type="search"
            aria-label="Search groceries"
            value={searchQuery}
            onChange={(event) => setSearchQuery(event.target.value)}
            placeholder="Search fruits, veggies..."
            className="rounded-lg border border-slate-300 px-3 py-1.5 text-sm"
          />

          <select
            aria-label="Sort products"
            value={sortBy}
            onChange={(event) => setSortBy(event.target.value)}
            className="rounded-lg border border-slate-300 px-3 py-1.5 text-sm"
          >
            <option value="featured">Featured</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="rating">Top Rated</option>
          </select>
        </div>
      </div>

      <div className="mb-6 flex flex-wrap gap-2" role="group" aria-label="Filter by category">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            aria-pressed={category === cat}
            onClick={() => setCategory(cat)}
            className={`rounded-full px-4 py-1.5 text-sm font-semibold transition-colors ${
              category === cat
                ? 'bg-[#81C408] text-white'
                : 'border border-slate-300 bg-white text-slate-700 hover:bg-slate-50'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {items.length === 0 ? (
        <p className="rounded-xl border border-dashed border-slate-300 p-8 text-center text-sm text-slate-500">
          No produce items match your current filter.
        </p>
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((product) => (
            <article
              key={product.id}
              className="flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs"
            >
              <img
                src={product.image}
                alt={product.name}
                className="h-44 w-full object-cover"
              />
              <div className="flex flex-1 flex-col justify-between p-4">
                <div>
                  <span className="text-xs font-semibold uppercase tracking-wide text-[#81C408]">
                    {product.category}
                  </span>
                  <h3 className="mt-1 text-base font-bold text-slate-900">{product.name}</h3>
                  <p className="mt-1 text-sm text-slate-600">
                    ${product.price.toFixed(2)} / {product.unit} · ★ {product.rating}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => handleAdd(product)}
                  className="mt-4 rounded-xl border border-amber-400 px-3 py-2 text-sm font-semibold text-slate-800 hover:bg-[#81C408] hover:text-white"
                >
                  {recentId === product.id ? 'Added to Basket' : 'Add to Cart'}
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}

export function filterCatalogItems(items, query = '', category = 'All') {
  const term = String(query).trim().toLowerCase();
  return items.filter((item) => {
    if (category !== 'All' && item.category !== category) {
      return false;
    }
    if (!term) return true;
    return (
      item.name.toLowerCase().includes(term) ||
      item.category.toLowerCase().includes(term)
    );
  });
}

export function sortCatalogItems(items, sortBy = 'featured') {
  const copy = [...items];
  if (sortBy === 'price-asc') {
    return copy.sort((a, b) => a.price - b.price);
  }
  if (sortBy === 'price-desc') {
    return copy.sort((a, b) => b.price - a.price);
  }
  if (sortBy === 'rating') {
    return copy.sort((a, b) => b.rating - a.rating);
  }
  return copy;
}

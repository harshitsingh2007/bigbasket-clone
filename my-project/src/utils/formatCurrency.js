export function formatPrice(amount, currency = 'USD') {
  const safe = Number(amount);
  if (!Number.isFinite(safe)) return '$0.00';
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency,
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(safe);
}

export function formatRatingLabel(rating) {
  const safe = Math.max(0, Math.min(5, Number(rating) || 0));
  return `${safe.toFixed(1)} / 5.0`;
}

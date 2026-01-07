const PROMO_CODES = {
  FRESH10: 0.1,
  ORGANIC15: 0.15,
};

export function addItemToCart(cartItems, product, quantity = 1) {
  const safeQty = Math.max(1, Number(quantity) || 1);
  const existing = cartItems.find((item) => item.id === product.id);
  if (existing) {
    return cartItems.map((item) =>
      item.id === product.id ? { ...item, quantity: item.quantity + safeQty } : item,
    );
  }
  return [
    ...cartItems,
    {
      id: product.id,
      name: product.name,
      price: Number(product.price),
      unit: product.unit || 'unit',
      quantity: safeQty,
    },
  ];
}

export function updateCartQuantity(cartItems, productId, nextQuantity) {
  if (nextQuantity <= 0) {
    return cartItems.filter((item) => item.id !== productId);
  }
  return cartItems.map((item) =>
    item.id === productId ? { ...item, quantity: nextQuantity } : item,
  );
}

export function removeFromCart(cartItems, productId) {
  return cartItems.filter((item) => item.id !== productId);
}

export function countCartItems(cartItems) {
  return cartItems.reduce((sum, item) => sum + item.quantity, 0);
}

export function calculateSubtotal(cartItems) {
  const sum = cartItems.reduce((total, item) => total + item.price * item.quantity, 0);
  return Number(sum.toFixed(2));
}

export function applyPromoDiscount(subtotal, rawCode = '') {
  const code = String(rawCode).trim().toUpperCase();
  const rate = PROMO_CODES[code] || 0;
  const discount = Number((subtotal * rate).toFixed(2));
  const finalTotal = Number(Math.max(0, subtotal - discount).toFixed(2));
  return {
    applied: rate > 0,
    code: rate > 0 ? code : '',
    discount,
    total: finalTotal,
  };
}

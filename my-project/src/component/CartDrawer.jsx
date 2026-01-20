import { useEffect, useId, useRef, useState } from 'react';
import { useCart } from '../context/CartContext';
import { applyPromoDiscount } from '../utils/cartHelpers';

export default function CartDrawer() {
  const { items, subtotal, isDrawerOpen, setIsDrawerOpen, setQuantity, removeItem, clearCart } =
    useCart();
  const [promoCode, setPromoCode] = useState('');
  const [checkoutNote, setCheckoutNote] = useState('');
  const dialogRef = useRef(null);
  const titleId = useId();
  const promoId = useId();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (isDrawerOpen && !dialog.open) {
      dialog.showModal();
    } else if (!isDrawerOpen && dialog.open) {
      dialog.close();
    }
  }, [isDrawerOpen]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const handleClose = () => {
      setIsDrawerOpen(false);
    };
    dialog.addEventListener('close', handleClose);
    return () => dialog.removeEventListener('close', handleClose);
  }, [setIsDrawerOpen]);

  const summary = applyPromoDiscount(subtotal, promoCode);

  const handleCheckout = () => {
    clearCart();
    setCheckoutNote('Order placed locally! Thank you for shopping with Fruitables.');
  };

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      className="m-auto w-full max-w-md rounded-2xl border border-slate-200 bg-white p-0 text-slate-900 shadow-2xl"
    >
      <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4">
        <h2 id={titleId} className="text-lg font-bold">
          Your Basket
        </h2>
        <button
          type="button"
          onClick={() => setIsDrawerOpen(false)}
          className="rounded-lg border border-slate-200 px-3 py-1 text-sm font-semibold hover:bg-slate-100"
        >
          Close
        </button>
      </div>

      <div className="max-h-[60dvh] space-y-3 overflow-y-auto p-5">
        {items.length === 0 ? (
          <p className="text-sm text-slate-500">
            {checkoutNote || 'Your basket is empty. Add fresh produce from the catalog.'}
          </p>
        ) : (
          items.map((item) => (
            <div
              key={item.id}
              className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 p-3"
            >
              <div>
                <p className="font-semibold text-sm">{item.name}</p>
                <p className="text-xs text-slate-500">
                  ${item.price.toFixed(2)} / {item.unit}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  aria-label={`Decrease quantity of ${item.name}`}
                  onClick={() => setQuantity(item.id, item.quantity - 1)}
                  className="h-7 w-7 rounded border border-slate-300 text-sm font-bold"
                >
                  -
                </button>
                <span className="min-w-[1.25rem] text-center text-sm font-semibold">
                  {item.quantity}
                </span>
                <button
                  type="button"
                  aria-label={`Increase quantity of ${item.name}`}
                  onClick={() => setQuantity(item.id, item.quantity + 1)}
                  className="h-7 w-7 rounded border border-slate-300 text-sm font-bold"
                >
                  +
                </button>
                <button
                  type="button"
                  onClick={() => removeItem(item.id)}
                  className="ml-1 text-xs font-semibold text-rose-600 hover:underline"
                >
                  Remove
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {items.length > 0 ? (
        <div className="space-y-3 border-t border-slate-200 bg-slate-50 p-5">
          <div>
            <label htmlFor={promoId} className="mb-1 block text-xs font-semibold text-slate-600">
              Promo Code (try FRESH10)
            </label>
            <input
              id={promoId}
              type="text"
              value={promoCode}
              onChange={(event) => setPromoCode(event.target.value)}
              placeholder="FRESH10"
              className="w-full rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm"
            />
          </div>

          <div className="space-y-1 text-sm">
            <div className="flex justify-between">
              <span className="text-slate-600">Subtotal</span>
              <span className="font-semibold">${subtotal.toFixed(2)}</span>
            </div>
            {summary.applied ? (
              <div className="flex justify-between text-emerald-700">
                <span>Discount ({summary.code})</span>
                <span>-${summary.discount.toFixed(2)}</span>
              </div>
            ) : null}
            <div className="flex justify-between border-t border-slate-200 pt-1 text-base font-bold">
              <span>Total</span>
              <span>${summary.total.toFixed(2)}</span>
            </div>
          </div>

          <button
            type="button"
            onClick={handleCheckout}
            className="w-full rounded-xl bg-[#81C408] py-2.5 text-sm font-bold text-white hover:bg-[#6da706]"
          >
            Checkout
          </button>
        </div>
      ) : null}
    </dialog>
  );
}

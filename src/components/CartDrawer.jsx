import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  FREE_SHIPPING_THRESHOLD,
  useCart,
} from "../context/CartContext";
import { formatPrice } from "../data/coffees";

export default function CartDrawer() {
  const {
    items,
    itemCount,
    subtotal,
    shipping,
    total,
    amountToFreeShipping,
    isOpen,
    closeCart,
    updateQuantity,
    removeItem,
  } = useCart();

  const [checkingOut, setCheckingOut] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") closeCart();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen, closeCart]);

  const handleCheckout = async () => {
    setCheckingOut(true);
    setError("");

    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          items: items.map((i) => ({
            coffeeId: i.coffeeId,
            weight: i.weight,
            grind: i.grind,
            quantity: i.quantity,
          })),
        }),
      });

      const data = await res.json();

      if (!res.ok || !data.url) {
        throw new Error(data.error || "Unable to start checkout.");
      }

      window.location.href = data.url;
    } catch (err) {
      setError(err.message || "Something went wrong starting checkout.");
      setCheckingOut(false);
    }
  };

  if (!isOpen) return null;

  const progressPct = Math.min(
    100,
    (subtotal / FREE_SHIPPING_THRESHOLD) * 100
  );

  return (
    <div
      className="cart-backdrop"
      role="presentation"
      onClick={(e) => {
        if (e.target === e.currentTarget) closeCart();
      }}
    >
      <aside
        className="cart-drawer"
        role="dialog"
        aria-modal="true"
        aria-label="Shopping Basket"
      >
        <div className="cart-header">
          <div>
            <p className="eyebrow">Your Basket</p>
            <h2>
              {itemCount} {itemCount === 1 ? "Bag" : "Bags"}
            </h2>
          </div>
          <button
            type="button"
            className="cart-close-btn"
            onClick={closeCart}
            aria-label="Close basket"
          >
            ✕
          </button>
        </div>

        {/* Free UK Delivery Progress Bar */}
        {items.length > 0 && (
          <div className="cart-shipping-bar">
            <p>
              {amountToFreeShipping > 0 ? (
                <>
                  Add <strong>{formatPrice(amountToFreeShipping)}</strong> more
                  for <strong>free UK delivery</strong>
                </>
              ) : (
                <>
                  You&apos;ve unlocked <strong>free UK delivery</strong>
                </>
              )}
            </p>
            <div className="cart-shipping-track">
              <div
                className="cart-shipping-fill"
                style={{ width: `${progressPct}%` }}
              />
            </div>
          </div>
        )}

        {/* Basket Items */}
        <div className="cart-items">
          {items.length === 0 ? (
            <div className="cart-empty">
              <p className="cart-empty-title">Your basket is empty.</p>
              <p className="cart-empty-sub">
                Explore our freshly roasted blends and single origins, or take
                the 5-question taste quiz.
              </p>
              <div className="cart-empty-actions">
                <Link
                  to="/store"
                  className="btn btn-primary"
                  onClick={closeCart}
                >
                  Browse Store
                </Link>
                <Link
                  to="/finder"
                  className="btn btn-secondary"
                  onClick={closeCart}
                >
                  Coffee Finder
                </Link>
              </div>
            </div>
          ) : (
            items.map((item) => (
              <div key={item.key} className="cart-item">
                <div className="cart-item-top">
                  <div>
                    <Link
                      to={`/store/${item.coffeeId}`}
                      className="cart-item-title"
                      onClick={closeCart}
                    >
                      {item.name}
                    </Link>
                    <p className="cart-item-meta">
                      {item.weight} · {item.grind}
                    </p>
                  </div>
                  <button
                    type="button"
                    className="cart-remove-btn"
                    onClick={() => removeItem(item.key)}
                    aria-label={`Remove ${item.name}`}
                  >
                    Remove
                  </button>
                </div>

                <div className="cart-item-bottom">
                  <div className="qty-control qty-control--sm">
                    <button
                      type="button"
                      onClick={() =>
                        updateQuantity(item.key, item.quantity - 1)
                      }
                      aria-label="Decrease quantity"
                    >
                      −
                    </button>
                    <span>{item.quantity}</span>
                    <button
                      type="button"
                      onClick={() =>
                        updateQuantity(item.key, item.quantity + 1)
                      }
                      aria-label="Increase quantity"
                    >
                      +
                    </button>
                  </div>
                  <span className="cart-item-price">
                    {formatPrice(item.lineTotal)}
                  </span>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Totals & Stripe Checkout Button */}
        {items.length > 0 && (
          <div className="cart-footer">
            {error && <p className="cart-error">{error}</p>}

            <div className="cart-summary-row">
              <span>Subtotal</span>
              <span>{formatPrice(subtotal)}</span>
            </div>
            <div className="cart-summary-row">
              <span>UK Delivery</span>
              <span>{shipping === 0 ? "Free" : formatPrice(shipping)}</span>
            </div>
            <div className="cart-summary-row cart-summary-total">
              <span>Estimated Total</span>
              <strong>{formatPrice(total)}</strong>
            </div>

            <button
              type="button"
              className="btn btn-primary cart-checkout-btn"
              onClick={handleCheckout}
              disabled={checkingOut}
            >
              {checkingOut
                ? "Redirecting to Stripe..."
                : `Checkout — ${formatPrice(total)}`}
            </button>

            <p className="cart-secure-note">
              Secure payment powered by Stripe · Apple Pay, Google Pay &amp;
              Cards
            </p>
          </div>
        )}
      </aside>
    </div>
  );
}
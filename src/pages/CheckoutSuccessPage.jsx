import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { formatPrice } from "../data/coffees";

export default function CheckoutSuccessPage() {
  const [searchParams] = useSearchParams();
  const sessionId = searchParams.get("session_id");
  const { clearCart } = useCart();

  const [status, setStatus] = useState(sessionId ? "loading" : "missing");
  const [order, setOrder] = useState(null);

  useEffect(() => {
    if (!sessionId) return;

    let active = true;

    fetch(`/api/checkout-session?session_id=${encodeURIComponent(sessionId)}`)
      .then((res) => (res.ok ? res.json() : Promise.reject()))
      .then((data) => {
        if (!active) return;
        setOrder(data);
        setStatus("ready");
        if (data.paymentStatus === "paid") {
          clearCart();
        }
      })
      .catch(() => {
        if (!active) return;
        setStatus("error");
      });

    return () => {
      active = false;
    };
  }, [sessionId]);

  return (
    <section className="section">
      <div className="container">
        <div className="success-card">
          {status === "loading" && (
            <>
              <p className="eyebrow">Confirming Payment</p>
              <h1>Checking your order...</h1>
            </>
          )}

          {status === "ready" && order && (
            <>
              <p className="eyebrow">Order Confirmed</p>
              <h1>
                Thank you{order.customerName ? `, ${order.customerName}` : ""}.
              </h1>
              <p className="hero-sub">
                Your order is in and we&apos;re getting your beans ready.
                {order.customerEmail && (
                  <>
                    {" "}
                    A receipt has been sent to{" "}
                    <strong>{order.customerEmail}</strong>.
                  </>
                )}
              </p>

              {order.items.length > 0 && (
                <div className="success-summary">
                  {order.items.map((item, idx) => (
                    <div key={idx} className="success-line">
                      <span>
                        {item.quantity} × {item.description}
                      </span>
                      <strong>{formatPrice(item.amountTotal / 100)}</strong>
                    </div>
                  ))}
                  <div className="success-line success-total">
                    <span>Total Paid (incl. delivery)</span>
                    <strong>{formatPrice(order.amountTotal / 100)}</strong>
                  </div>
                </div>
              )}

              <div className="detail-actions success-actions">
                <Link to="/store" className="btn btn-primary">
                  Continue Browsing
                </Link>
                <Link to="/" className="btn btn-secondary">
                  Back to Home
                </Link>
              </div>
            </>
          )}

          {(status === "missing" || status === "error") && (
            <>
              <p className="eyebrow">Order Status</p>
              <h1>We couldn&apos;t load that confirmation.</h1>
              <p className="hero-sub">
                If you completed payment, check your email for your Stripe
                receipt or email{" "}
                <a
                  href="mailto:eterris@terriscoffeeco.com"
                  className="card-link"
                >
                  eterris@terriscoffeeco.com
                </a>
                .
              </p>
              <Link to="/store" className="btn btn-primary">
                Return to Store
              </Link>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
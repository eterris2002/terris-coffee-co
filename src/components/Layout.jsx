import { useEffect, useState } from "react";
import { Link, NavLink, Outlet, useLocation } from "react-router-dom";
import { useCart } from "../context/CartContext";
import CartDrawer from "./CartDrawer";

const NAV_ITEMS = [
  { label: "Home", to: "/" },
  { label: "Store", to: "/store" },
  { label: "Coffee Finder", to: "/finder" },
  { label: "Our Story", to: "/story" },
  { label: "Contact", to: "/contact" },
];

export default function Layout() {
  const [logoError, setLogoError] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { pathname } = useLocation();
  const { itemCount, toggleCart } = useCart();

  useEffect(() => {
    setMenuOpen(false);
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <div className="page">
      <header className="nav">
        <div className="container nav-inner">
          <Link to="/" className="brand" aria-label="Terris Coffee Co. Home">
            {!logoError ? (
              <img
                src="/logo.png"
                alt="Terris Coffee Co."
                className="brand-logo"
                onError={() => setLogoError(true)}
              />
            ) : (
              <span className="brand-name">Terris Coffee Co.</span>
            )}
          </Link>

          {/* Desktop Navigation */}
          <nav className="nav-links" aria-label="Primary">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === "/"}
                className={({ isActive }) =>
                  isActive ? "nav-link active" : "nav-link"
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          {/* Basket Button + Mobile Burger */}
          <div className="nav-actions">
            <button
              type="button"
              className="cart-nav-btn"
              onClick={toggleCart}
              aria-label={`Open shopping basket, ${itemCount} items`}
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" />
                <path d="M3 6h18" />
                <path d="M16 10a4 4 0 0 1-8 0" />
              </svg>
              <span className="cart-nav-label">Basket</span>
              {itemCount > 0 && (
                <span className="cart-badge">{itemCount}</span>
              )}
            </button>

            <button
              type="button"
              className={`nav-toggle ${menuOpen ? "open" : ""}`}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              onClick={() => setMenuOpen((prev) => !prev)}
            >
              <span />
              <span />
              <span />
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        <nav
          id="mobile-menu"
          className={`mobile-menu ${menuOpen ? "open" : ""}`}
          aria-label="Mobile Navigation"
        >
          <div className="container mobile-menu-inner">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === "/"}
                className={({ isActive }) =>
                  isActive ? "mobile-link active" : "mobile-link"
                }
              >
                {item.label}
              </NavLink>
            ))}
          </div>
        </nav>
      </header>

      <main className="main-content">
        <Outlet />
      </main>

      <footer className="footer">
        <div className="container footer-inner">
          <Link to="/" className="footer-brand" aria-label="Terris Coffee Co.">
            {!logoError ? (
              <img
                src="/logo.png"
                alt="Terris Coffee Co."
                className="footer-logo"
                onError={() => setLogoError(true)}
              />
            ) : (
              <span className="brand-name">Terris Coffee Co.</span>
            )}
          </Link>
          <div className="footer-info">
            <span>© {new Date().getFullYear()} Terris Coffee Co.</span>
            <span className="dot">•</span>
            <span>terriscoffeeco.com</span>
          </div>
        </div>
      </footer>

      <CartDrawer />
    </div>
  );
}
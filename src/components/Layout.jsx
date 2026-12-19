import { useEffect, useState } from "react";
import { Link, NavLink, Outlet, useLocation } from "react-router-dom";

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

  // Close mobile drawer and scroll to top on page navigation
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

          {/* Mobile Hamburger Button */}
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
    </div>
  );
}
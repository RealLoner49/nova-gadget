import React, { useEffect, useMemo, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { useCart } from "../state/CartContext.jsx";
import { useTheme } from "../state/ThemeContext.jsx";
import { useAuth } from "../state/AuthContext.jsx";
import { openToast } from "./ToastHost.jsx";
import Icon from "./Icon.jsx";

export default function Navbar() {
  const auth = useAuth();
  const { count } = useCart();
  const { theme, toggle } = useTheme();
  const [open, setOpen] = useState(false);
  const location = useLocation();

  useEffect(() => setOpen(false), [location.pathname]);

  const navClass = ({ isActive }) =>
    "navLink" + (isActive ? " navLinkActive" : "");

  const chip = useMemo(() => (count > 99 ? "99+" : String(count)), [count]);

  const firstName =
    auth.profile?.fullName?.split(" ")[0] ||
    auth.user?.displayName?.split(" ")[0] ||
    auth.user?.email?.split("@")[0] ||
    "Account";

  async function handleLogout() {
    try {
      await auth.logout();
      openToast("Logged out");
    } catch (err) {
      openToast(err?.message || "Logout failed.");
    }
  }

  return (
    <header className="navWrap">
      <div className="navInner">
        <Link to="/" className="brand" aria-label="Nova Gadgets Home">
          <Icon name="bolt" className="brandMark" aria-hidden="true" />
          <span className="brandText">
            Nova<span className="brandAccent">Gadgets</span>
          </span>
        </Link>

        <nav className={"navLinks " + (open ? "navLinksOpen" : "")} aria-label="Primary">
          <NavLink to="/" className={navClass} end>Home</NavLink>
          <NavLink to="/shop" className={navClass}>Shop</NavLink>
          <a
            className="navLink"
            href="#support"
            onClick={(e) => {
              e.preventDefault();
              openToast("Support is in the footer. Tap the links below.");
              document.getElementById("support")?.scrollIntoView({ behavior: "smooth" });
            }}
          >
            Support
          </a>
        </nav>

        <div className="navActions">
          <button
            className="iconBtn"
            onClick={toggle}
            aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
            title={theme === "dark" ? "Light mode" : "Dark mode"}
          >
            <Icon name={theme === "dark" ? "sun" : "moon"} />
          </button>

          <Link className="cartBtn" to="/cart" aria-label="View cart">
            <Icon name="cart" aria-hidden="true" />
            <span className="cartPill">{chip}</span>
          </Link>

          {auth.isAuthed ? (
            <button
              className="accountBtn"
              onClick={handleLogout}
              title="Logout"
              aria-label="Logout"
            >
              <span className="accountDot" aria-hidden="true" />
              <span className="accountText">{firstName}</span>
              <span className="muted small">Logout</span>
            </button>
          ) : (
            <Link className="accountBtn" to="/login" aria-label="Login">
              <span className="accountDot" aria-hidden="true" />
              <span className="accountText">Login</span>
              <span className="muted small">Account</span>
            </Link>
          )}

          <button
            className="burger iconBtn"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Close menu" : "Open menu"}
          >
            <span className={"burgerLines " + (open ? "burgerLinesOpen" : "")} />
          </button>
        </div>
      </div>
    </header>
  );
}
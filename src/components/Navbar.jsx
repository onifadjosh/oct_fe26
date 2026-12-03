import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";

const links = [
  { to: "/", label: "Home", end: true },
  { to: "/users", label: "Users" },
  { to: "/contact", label: "Contact" },
];

const Navbar = () => {
  // The drawer is remembered as the route it was opened on, so navigating
  // anywhere — including via the back button — closes it without an effect.
  const [openAt, setopenAt] = useState(null);
  const { pathname } = useLocation();

  const open = openAt === pathname;
  const setopen = (next) => setopenAt(next ? pathname : null);

  // Escape closes it, as a dialog-like overlay should.
  useEffect(() => {
    if (!open) return;

    const onKey = (event) => {
      if (event.key === "Escape") setopenAt(null);
    };

    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <nav className="topbar">
      <div className="topbar__inner">
        <Link to="/" className="topbar__brand">
          <span className="topbar__mark">U</span>
          Usermgr
        </Link>

        <button
          type="button"
          className="topbar__toggle"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="topbar-menu"
          onClick={() => setopen(!open)}
        >
          <span className={`burger ${open ? "burger--open" : ""}`}>
            <span />
            <span />
            <span />
          </span>
        </button>

        <ul
          id="topbar-menu"
          className={`topbar__links ${open ? "is-open" : ""}`}
        >
          {links.map((link) => (
            <li key={link.to}>
              <NavLink
                to={link.to}
                end={link.end}
                className={({ isActive }) =>
                  `topbar__link ${isActive ? "is-active" : ""}`
                }
              >
                {link.label}
              </NavLink>
            </li>
          ))}

          <li className="topbar__divider" aria-hidden="true" />

          <li className="topbar__cta">
            <Link to="/login" className="btn-mono btn-mono--ghost btn-mono--sm">
              Sign in
            </Link>
          </li>
          <li className="topbar__cta">
            <Link
              to="/register"
              className="btn-mono btn-mono--solid btn-mono--sm"
            >
              Register
            </Link>
          </li>
        </ul>
      </div>

      {open ? (
        <div
          className="topbar__scrim"
          onClick={() => setopen(false)}
          aria-hidden="true"
        />
      ) : null}
    </nav>
  );
};

export default Navbar;

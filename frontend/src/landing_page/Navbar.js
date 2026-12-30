import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import { LOGIN_URL, SIGNUP_URL } from "../config";

const navItems = [
  ["/about", "About"],
  ["/product", "Products"],
  ["/pricing", "Pricing"],
  ["/support", "Support"],
];

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav
      className="navbar navbar-expand-lg border-bottom sticky-top"
      style={{ backgroundColor: "#FFF" }}
    >
      <div className="container p-2">
        <NavLink
          className="navbar-brand"
          to="/"
          onClick={() => setMenuOpen(false)}
        >
          <img
            src="/media/images/logo.svg"
            className="brand-logo"
            alt="KitePaper home"
          />
        </NavLink>
        <button
          className="navbar-toggler"
          type="button"
          aria-controls="navbarSupportedContent"
          aria-expanded={menuOpen}
          aria-label="Toggle navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        <div
          className={`collapse navbar-collapse justify-content-end${
            menuOpen ? " show" : ""
          }`}
          id="navbarSupportedContent"
        >
          <ul className="navbar-nav mb-lg-0">
            <li className="nav-item">
              <a
                className="nav-link"
                href={SIGNUP_URL}
                onClick={() => setMenuOpen(false)}
              >
                Sign up
              </a>
            </li>
            {navItems.map(([to, label]) => (
              <li className="nav-item" key={to}>
                <NavLink
                  className="nav-link"
                  to={to}
                  onClick={() => setMenuOpen(false)}
                >
                  {label}
                </NavLink>
              </li>
            ))}
            <li className="nav-item">
              <a
                className="nav-link"
                href={LOGIN_URL}
                onClick={() => setMenuOpen(false)}
              >
                Log in
              </a>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;

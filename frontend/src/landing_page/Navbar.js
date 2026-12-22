import React from "react";
import { NavLink } from "react-router-dom";

function Navbar() {
  return (
    <nav
      className="navbar navbar-expand-lg border-bottom sticky-top"
      style={{ backgroundColor: "#FFF" }}
    >
      <div className="container p-2">
        <NavLink className="navbar-brand" to="/">
          <img
            src="/media/images/logo.svg"
            className="brand-logo"
            alt="Zerodha home"
          />
        </NavLink>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarSupportedContent"
          aria-controls="navbarSupportedContent"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse justify-content-end" id="navbarSupportedContent">
          <ul className="navbar-nav mb-lg-0">
            {[['/signup', 'Sign up'], ['/about', 'About'], ['/product', 'Products'], ['/pricing', 'Pricing'], ['/support', 'Support']].map(([to, label]) => <li className="nav-item" key={to}><NavLink className="nav-link" to={to}>{label}</NavLink></li>)}
            <li className="nav-item"><a className="nav-link" href={process.env.REACT_APP_DASHBOARD_URL || "http://localhost:3001"}>Log in</a></li>
          </ul>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;

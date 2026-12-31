import React, { useContext, useEffect, useRef, useState } from "react";
import { NavLink } from "react-router-dom";
import AuthContext from "./AuthContext";

const links = [
  ["/", "Dashboard"],
  ["/orders", "Orders"],
  ["/holdings", "Holdings"],
  ["/positions", "Positions"],
  ["/funds", "Funds"],
  ["/apps", "Apps"],
];

const Menu = ({ user }) => {
  const [isProfileDropdownOpen, setIsProfileDropdownOpen] = useState(false);
  const { logout } = useContext(AuthContext);
  const profileRef = useRef(null);

  useEffect(() => {
    const handleOutside = (event) => {
      if (profileRef.current && !profileRef.current.contains(event.target)) {
        setIsProfileDropdownOpen(false);
      }
    };
    const handleEscape = (event) => {
      if (event.key === "Escape") setIsProfileDropdownOpen(false);
    };
    document.addEventListener("mousedown", handleOutside);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  const initials = (user?.name || "U").trim().slice(0, 2).toUpperCase();

  return (
    <div className="menu-container">
      <NavLink to="/" className="brand-link" aria-label="PatangLab home">
        <img src="/logo.svg" className="brand-logo" alt="PatangLab" />
      </NavLink>
      <nav className="menus" aria-label="Dashboard navigation">
        <ul>
          {links.map(([to, label]) => (
            <li key={to}>
              <NavLink
                to={to}
                end={to === "/"}
                className={({ isActive }) => (isActive ? "menu selected" : "menu")}
              >
                {label}
              </NavLink>
            </li>
          ))}
        </ul>
        <hr className="menu-divider" />
        <div className="profile-wrapper" ref={profileRef}>
          <button
            type="button"
            className="profile"
            aria-expanded={isProfileDropdownOpen}
            aria-label="Account menu"
            onClick={() => setIsProfileDropdownOpen((open) => !open)}
          >
            <span className="avatar">{initials}</span>
            <span className="username">{user?.name || "Account"}</span>
          </button>
          {isProfileDropdownOpen && (
            <div className="profile-dropdown">
              <div className="profile-meta">
                <strong>{user?.name}</strong>
                <small>{user?.email}</small>
              </div>
              <button className="logout" type="button" onClick={logout}>
                Log out
              </button>
            </div>
          )}
        </div>
      </nav>
    </div>
  );
};

export default Menu;

import React, { useContext, useState } from "react";

import { NavLink } from "react-router-dom";
import AuthContext from "./AuthContext";

const Menu = ({ user }) => {
  const [isProfileDropdownOpen, setIsProfileDropdownOpen] = useState(false);
  const { logout } = useContext(AuthContext);

  const handleProfileClick = (index) => {
    setIsProfileDropdownOpen(!isProfileDropdownOpen);
  };

  const links = [["/", "Dashboard"], ["/orders", "Orders"], ["/holdings", "Holdings"], ["/positions", "Positions"], ["/funds", "Funds"], ["/apps", "Apps"]];

  return (
    <div className="menu-container">
      <img src="/logo.png" style={{ width: "50px" }} alt="Zerodha" />
      <div className="menus">
        <ul>{links.map(([to, label]) => <li key={to}><NavLink style={{ textDecoration: "none" }} to={to} end={to === "/"}><p className={({ isActive }) => isActive ? "menu selected" : "menu"}>{label}</p></NavLink></li>)}</ul>
        <hr />
        <div className="profile" onClick={handleProfileClick}>
          <div className="avatar">{user?.name?.slice(0, 2).toUpperCase()}</div>
          <p className="username">{user?.name}</p>
        </div>
        {isProfileDropdownOpen && <button className="logout" type="button" onClick={logout}>Log out</button>}
      </div>
    </div>
  );
};

export default Menu;

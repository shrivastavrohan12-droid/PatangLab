import React, { useContext } from "react";

import Menu from "./Menu";
import AuthContext from "./AuthContext";

const TopBar = () => {
  const { user } = useContext(AuthContext);
  return (
    <div className="topbar-container">
      <div className="indices-container">
        <div className="nifty">
          <p className="index">NIFTY 50</p>
          <p className="index-points">Simulated</p>
          <p className="percent">Local market</p>
        </div>
        <div className="sensex">
          <p className="index">SENSEX</p>
          <p className="index-points">Paper</p>
          <p className="percent">Trading</p>
        </div>
      </div>

      <Menu user={user} />
    </div>
  );
};

export default TopBar;

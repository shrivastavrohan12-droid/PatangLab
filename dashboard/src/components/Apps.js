import React from "react";
import { Link } from "react-router-dom";

const Apps = () => {
  return (
    <>
      <h3 className="title">Connected apps</h3>
      <p className="simulated-note">
        This local environment runs simulated paper trading only. External
        brokerage integrations are not connected.
      </p>
      <div className="summary-cards apps-grid">
        <div>
          <small>Active workspace</small>
          <strong>PatangLab</strong>
          <p className="simulated-note">
            Simulated equities watchlist, orders, holdings, positions, and funds
            ledger.
          </p>
          <Link to="/" className="btn apps-link">
            Open dashboard
          </Link>
        </div>
        <div>
          <small>Order history</small>
          <strong>Executed trades</strong>
          <p className="simulated-note">
            Filter and search every simulated BUY and SELL order placed by your
            account.
          </p>
          <Link to="/orders" className="btn apps-link">
            View orders
          </Link>
        </div>
      </div>
    </>
  );
};

export default Apps;

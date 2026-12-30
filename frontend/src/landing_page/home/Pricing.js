import React from "react";
import { Link } from "react-router-dom";

function Pricing() {
  return (
    <div className="container py-5">
      <div className="row align-items-center g-4">
        <div className="col-12 col-md-5">
          <h2 className="mb-3 fs-2">Unbeatable pricing</h2>
          <p>
            We pioneered the concept of discount broking and price transparency
            in India. Flat fees and no hidden charges.
          </p>
          <Link to="/pricing" style={{ textDecoration: "none" }}>
            See Pricing &rarr;
          </Link>
        </div>
        <div className="col-12 col-md-6 offset-md-1">
          <div className="row text-center g-0">
            <div className="col-12 col-sm-6 p-4 border">
              <h3 className="mb-3 fs-1">₹0</h3>
              <p className="mb-0 text-muted">
                Free equity delivery and direct mutual funds
              </p>
            </div>
            <div className="col-12 col-sm-6 p-4 border">
              <h3 className="mb-3 fs-1">₹20</h3>
              <p className="mb-0 text-muted">Intraday and F&amp;O</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Pricing;

import React from "react";
import { Link } from "react-router-dom";

function Education() {
  return (
    <div className="container py-5">
      <div className="row align-items-center g-4">
        <div className="col-12 col-md-6 text-center">
          <img
            src="/learn.svg"
            alt="PatangLab learning resources"
            className="feature-illustration"
          />
        </div>
        <div className="col-12 col-md-6">
          <h2 className="mb-3 fs-2">Free and open market education</h2>
          <p>
            Explore structured market guides covering everything from equity
            basics and order types to portfolio risk and P&amp;L tracking.
          </p>
          <Link to="/support" style={{ textDecoration: "none" }}>
            Learning guides &rarr;
          </Link>
          <p className="mt-4">
            Review PatangLab pricing rules, brokerage notes, and simulated
            execution mechanics anytime.
          </p>
          <Link to="/pricing" style={{ textDecoration: "none" }}>
            Pricing &amp; charges &rarr;
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Education;

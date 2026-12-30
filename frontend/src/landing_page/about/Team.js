import React from "react";
import { Link } from "react-router-dom";
import { SIGNUP_URL } from "../../config";

function Team() {
  return (
    <div className="container">
      <div className="row py-4 mt-4 border-top">
        <div className="col-12">
          <h2 className="text-center fs-2">People</h2>
        </div>
      </div>

      <div
        className="row py-4 align-items-center text-muted g-4"
        style={{ lineHeight: "1.8", fontSize: "1.05rem" }}
      >
        <div className="col-12 col-md-5 text-center">
          <div className="founder-avatar" aria-label="KitePaper Team">
            KP
          </div>
          <h3 className="mt-4 fs-4 text-dark">KitePaper Team</h3>
          <h4 className="fs-6 fw-normal text-muted">
            Product &amp; Engineering
          </h4>
        </div>
        <div className="col-12 col-md-7 px-3 px-md-4">
          <p>
            KitePaper brings together a clean marketing portal and an isolated
            paper-trading dashboard so anyone can explore market mechanics
            without complex brokerage onboarding.
          </p>
          <p>
            Every trade is backed by an atomic balance and holdings ledger,
            making it ideal for learning order management and position tracking.
          </p>
          <p className="mb-0">
            Explore <Link to="/">Homepage</Link> /{" "}
            <Link to="/product">Products</Link> /{" "}
            <a href={SIGNUP_URL}>Create account</a>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Team;

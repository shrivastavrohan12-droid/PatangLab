import React from "react";
import { Link } from "react-router-dom";
import { SIGNUP_URL } from "../../config";

function Hero({ searchQuery, onSearchChange }) {
  return (
    <section className="container-fluid" id="supportHero">
      <div className="container">
        <div id="supportWrapper">
          <div className="d-flex align-items-center gap-3 flex-wrap">
            <img
              src="/logo-light.svg"
              alt="PatangLab"
              style={{ width: "145px", height: "auto" }}
            />
            <h4 className="mb-0">Support Portal</h4>
          </div>
          <a href="#topics">Browse topics</a>
        </div>
        <div className="row g-4 align-items-start">
          <div className="col-12 col-md-7">
            <h1 className="fs-3 fw-normal">
              Search for an answer or browse help topics below
            </h1>
            <input
              type="search"
              aria-label="Search help topics"
              placeholder="Eg. how do I buy a stock or view orders?"
              value={searchQuery}
              onChange={(event) => onSearchChange(event.target.value)}
            />
            <div className="support-quick-links">
              <a href={SIGNUP_URL}>Create account</a>
              <Link to="/pricing">Pricing &amp; charges</Link>
              <Link to="/product">Platform overview</Link>
            </div>
          </div>
          <div className="col-12 col-md-5">
            <h2 className="fs-4 fw-normal mb-3">Featured</h2>
            <ol className="ps-3 mb-0" style={{ lineHeight: "2" }}>
              <li>
                <a href="#topics">Paper-trading starting balance (₹1,00,000)</a>
              </li>
              <li>
                <a href="#topics">Placing simulated BUY and SELL orders</a>
              </li>
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;

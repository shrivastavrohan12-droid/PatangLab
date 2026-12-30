import React from "react";
import { Link } from "react-router-dom";
import { LOGIN_URL } from "../../config";

function Stats() {
  return (
    <div className="container py-5">
      <div className="row align-items-center g-5">
        <div className="col-12 col-lg-6">
          <h2 className="fs-2 mb-4">Trust with confidence</h2>
          <h3 className="fs-5">Customer-first always</h3>
          <p className="text-muted">
            KitePaper puts clarity first with a ₹1,00,000 virtual starting
            balance and transparent portfolio tracking.
          </p>
          <h3 className="fs-5">No spam or gimmicks</h3>
          <p className="text-muted">
            No gimmicks, spam, &ldquo;gamification&rdquo;, or annoying push
            notifications. Clean tools that you use at your pace, the way you
            like.
          </p>
          <h3 className="fs-5">The KitePaper universe</h3>
          <p className="text-muted">
            Not just a trading screen, but a connected ecosystem covering market
            watch, orders, holdings, positions, and virtual funds.
          </p>
          <h3 className="fs-5">Practice with confidence</h3>
          <p className="text-muted mb-0">
            Test buying, selling, and tracking unrealized P&amp;L safely with
            simulated local prices before risking real capital.
          </p>
        </div>
        <div className="col-12 col-lg-6 text-center">
          <img
            src="/media/images/illustration.svg"
            alt="KitePaper ecosystem"
            style={{ width: "90%" }}
          />
          <div className="d-flex flex-wrap justify-content-center gap-4 mt-4">
            <Link to="/product" style={{ textDecoration: "none" }}>
              Explore our products &rarr;
            </Link>
            <a href={LOGIN_URL} style={{ textDecoration: "none" }}>
              Try KitePaper demo &rarr;
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Stats;

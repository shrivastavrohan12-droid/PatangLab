import React from "react";

function Education() {
  return (
    <div className="container py-5">
      <div className="row align-items-center g-4">
        <div className="col-12 col-md-6 text-center">
          <img
            src="/media/images/illustration.svg"
            alt="Learning resources"
            style={{ width: "80%" }}
          />
        </div>
        <div className="col-12 col-md-6">
          <h2 className="mb-3 fs-2">Free and open market education</h2>
          <p>
            Varsity, the largest online stock market education book in the world
            covering everything from the basics to advanced trading.
          </p>
          <a
            href="https://zerodha.com/varsity/"
            target="_blank"
            rel="noopener noreferrer"
            style={{ textDecoration: "none" }}
          >
            Varsity &rarr;
          </a>
          <p className="mt-4">
            TradingQ&amp;A, the most active trading and investment community in
            India for all your market related queries.
          </p>
          <a
            href="https://tradingqna.com/"
            target="_blank"
            rel="noopener noreferrer"
            style={{ textDecoration: "none" }}
          >
            TradingQ&amp;A &rarr;
          </a>
        </div>
      </div>
    </div>
  );
}

export default Education;

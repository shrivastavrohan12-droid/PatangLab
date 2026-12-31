import React from "react";

function Awards() {
  return (
    <div className="container py-5">
      <div className="row align-items-center g-4">
        <div className="col-12 col-md-6 p-3 p-md-5 d-flex align-items-center justify-content-center">
          <div className="broker-illustration" aria-hidden="true">
            <span>₹</span>
            <strong>1.3 Cr+</strong>
            <small>investors</small>
          </div>
        </div>
        <div className="col-12 col-md-6 p-3 p-md-5">
          <h2 className="fs-1 mb-3">Built for modern retail trading</h2>
          <p className="mb-4">
            Practice equity investing and simulated order execution across
            multiple market instruments with PatangLab:
          </p>
          <div className="row">
            <div className="col-6">
              <ul>
                <li>Futures and Options</li>
                <li>Commodity derivatives</li>
                <li>Currency derivatives</li>
              </ul>
            </div>
            <div className="col-6">
              <ul>
                <li>Stocks &amp; IPOs</li>
                <li>Direct mutual funds</li>
                <li>Bonds and Govt. Securities</li>
              </ul>
            </div>
          </div>
          <p className="text-muted small mb-0 mt-3">
            Built for long-term investors and active traders.
          </p>
        </div>
      </div>
    </div>
  );
}

export default Awards;

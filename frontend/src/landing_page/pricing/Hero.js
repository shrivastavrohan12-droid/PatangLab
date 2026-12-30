import React from "react";

const plans = [
  {
    amount: "₹0",
    title: "Free equity delivery",
    description:
      "All equity delivery investments (NSE, BSE) are absolutely free — ₹0 brokerage.",
  },
  {
    amount: "₹20",
    title: "Intraday and F&O trades",
    description:
      "Flat ₹20 or 0.03% (whichever is lower) per executed order on intraday trades across equity, currency, and commodity trades.",
  },
  {
    amount: "₹0",
    title: "Free direct MF",
    description:
      "All direct mutual fund investments are absolutely free — ₹0 commissions & DP charges.",
  },
];

function Hero() {
  return (
    <div className="container">
      <div className="row py-5 mt-3 border-bottom text-center">
        <div className="col-12">
          <h1>Pricing</h1>
          <p className="text-muted mt-3 fs-5 mb-0">
            Free equity investments and flat ₹20 intraday and F&amp;O trades
          </p>
        </div>
      </div>
      <div className="row py-5 g-4 text-center">
        {plans.map((plan) => (
          <div className="col-12 col-md-4 p-3 p-md-4" key={plan.title}>
            <div className="pricing-badge mb-4" aria-hidden="true">
              {plan.amount}
            </div>
            <h2 className="fs-4">{plan.title}</h2>
            <p className="text-muted mb-0">{plan.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Hero;

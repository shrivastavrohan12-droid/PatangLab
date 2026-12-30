import React from "react";

function Hero() {
  return (
    <div className="container">
      <div className="row py-5 my-3">
        <div className="col-12">
          <h1 className="fs-2 text-center">
            We pioneered transparent, zero-friction paper trading
            <br className="d-none d-md-inline" /> Now, practice markets with
            KitePaper technology.
          </h1>
        </div>
      </div>

      <div
        className="row py-5 border-top text-muted g-4"
        style={{ lineHeight: "1.8", fontSize: "1.05rem" }}
      >
        <div className="col-12 col-md-6 px-3 px-md-5">
          <p>
            KitePaper was built with the goal of removing the barriers that new
            traders and investors face when learning how equity markets, orders,
            and portfolios work.
          </p>
          <p>
            Every account begins with ₹1,00,000 in virtual funds so you can
            place simulated BUY and SELL orders and inspect your P&amp;L without
            risking real money.
          </p>
        </div>
        <div className="col-12 col-md-6 px-3 px-md-5">
          <p>
            In addition, KitePaper connects educational market resources with a
            clean web trading workspace covering watchlist, holdings, positions,
            and a full funds ledger.
          </p>
          <p className="mb-0">
            Explore our products, review transparent fee schedules, or launch the
            trading dashboard right from the top navigation.
          </p>
        </div>
      </div>
    </div>
  );
}

export default Hero;

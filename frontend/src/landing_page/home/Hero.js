import React from "react";
import { SIGNUP_URL } from "../../config";

function Hero() {
  return (
    <section className="container hero-section text-center">
      <div className="hero-art" aria-hidden="true">
        <span>↗</span>
        <div className="hero-chart">
          <i />
          <i />
          <i />
          <i />
          <i />
        </div>
      </div>
      <h1>Invest in everything</h1>
      <p className="lead">
        Online platform to invest in stocks, derivatives, mutual funds, and more
      </p>
      <a className="btn btn-primary px-4 py-2" href={SIGNUP_URL}>
        Sign up now
      </a>
    </section>
  );
}

export default Hero;

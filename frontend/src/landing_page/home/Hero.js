import React from "react";
import { Link } from "react-router-dom";

function Hero() {
  return (
    <section className="container hero-section text-center">
      <div className="hero-art" aria-hidden="true"><span>↗</span><div className="hero-chart"><i /><i /><i /><i /><i /></div></div>
      <h1>Invest in everything</h1>
        <p className="lead">
          Online platform to invest in stocks, derivatives, mutual funds, and
          more
        </p>
      <Link className="btn btn-primary px-4 py-2" to="/signup">Open an account</Link>
    </section>
  );
}

export default Hero;

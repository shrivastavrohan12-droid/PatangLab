import React from "react";
import { Link } from "react-router-dom";

function Hero() {
  return (
    <div className="container border-bottom mb-4">
      <div className="text-center py-5">
        <h1>Technology</h1>
        <h2 className="text-muted mt-3 fs-4 fw-normal">
          Sleek, modern and intuitive trading platforms
        </h2>
        <p className="mt-3 mb-0">
          Check out our{" "}
          <Link to="/pricing" style={{ textDecoration: "none" }}>
            investment offerings &rarr;
          </Link>
        </p>
      </div>
    </div>
  );
}

export default Hero;

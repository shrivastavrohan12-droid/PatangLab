import React from "react";
import { Link } from "react-router-dom";

function LeftSection({
  imageURL,
  productName,
  productDescription,
  tryDemo,
  learnMore,
}) {
  return (
    <div className="container py-4 py-md-5">
      <div className="row align-items-center g-4">
        <div className="col-12 col-md-6 text-center">
          <img src={imageURL} alt={productName} style={{ width: "90%" }} />
        </div>
        <div className="col-12 col-md-6 px-3 px-md-5">
          <h2 className="fs-2 mb-3">{productName}</h2>
          <p className="text-muted">{productDescription}</p>
          <div className="d-flex flex-wrap gap-4 mt-3">
            {tryDemo && (
              <a href={tryDemo} style={{ textDecoration: "none" }}>
                Try Demo &rarr;
              </a>
            )}
            {learnMore && (
              <Link to={learnMore} style={{ textDecoration: "none" }}>
                Learn More &rarr;
              </Link>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default LeftSection;

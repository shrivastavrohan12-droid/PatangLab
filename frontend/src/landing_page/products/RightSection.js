import React from "react";
import { Link } from "react-router-dom";

function RightSection({
  imageURL,
  productName,
  productDescription,
  learnMore,
}) {
  return (
    <div className="container py-4 py-md-5">
      <div className="row align-items-center g-4 flex-column-reverse flex-md-row">
        <div className="col-12 col-md-6 px-3 px-md-5">
          <h2 className="fs-2 mb-3">{productName}</h2>
          <p className="text-muted">{productDescription}</p>
          {learnMore && (
            <div className="mt-3">
              <Link to={learnMore} style={{ textDecoration: "none" }}>
                Learn More &rarr;
              </Link>
            </div>
          )}
        </div>
        <div className="col-12 col-md-6 text-center">
          <img src={imageURL} alt={productName} style={{ width: "90%" }} />
        </div>
      </div>
    </div>
  );
}

export default RightSection;

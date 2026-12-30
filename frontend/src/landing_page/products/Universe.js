import React from "react";
import { SIGNUP_URL } from "../../config";

const partners = [
  { name: "Smallcase", description: "Thematic investment platform" },
  { name: "Sensibull", description: "Options trading platform" },
  { name: "Streak", description: "Algo & strategy platform" },
  { name: "Tijori", description: "Fundamental research platform" },
  { name: "Ditto", description: "Personalized insurance advice" },
  { name: "KitePaper Funds", description: "Virtual portfolio & ledger" },
];

function Universe() {
  return (
    <div className="container py-5">
      <div className="row text-center g-4">
        <div className="col-12">
          <h2 className="fs-2">The KitePaper Universe</h2>
          <p className="text-muted mb-0">
            Extend your trading and investment experience even further with our
            partner platforms
          </p>
        </div>

        {partners.map((partner) => (
          <div className="col-12 col-sm-6 col-md-4 p-3" key={partner.name}>
            <img
              src="/media/images/partner.svg"
              alt={partner.name}
              style={{ maxWidth: "180px" }}
              className="mb-2"
            />
            <p className="fw-semibold mb-1">{partner.name}</p>
            <p className="small text-muted mb-0">{partner.description}</p>
          </div>
        ))}

        <div className="col-12 mt-4">
          <a className="btn btn-primary fs-5 px-4 py-2" href={SIGNUP_URL}>
            Sign up now
          </a>
        </div>
      </div>
    </div>
  );
}

export default Universe;

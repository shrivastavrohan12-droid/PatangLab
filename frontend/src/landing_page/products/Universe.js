import React from "react";
import { SIGNUP_URL } from "../../config";

const partners = [
  { code: "SC", name: "Smallcase", description: "Thematic investment platform" },
  { code: "SB", name: "Sensibull", description: "Options trading platform" },
  { code: "ST", name: "Streak", description: "Algo & strategy platform" },
  { code: "TJ", name: "Tijori", description: "Fundamental research platform" },
  { code: "DT", name: "Ditto", description: "Personalized insurance advice" },
  { code: "PF", name: "PatangLab Funds", description: "Virtual portfolio & ledger" },
];

function Universe() {
  return (
    <div className="container py-5">
      <div className="row text-center g-4">
        <div className="col-12">
          <h2 className="fs-2">The PatangLab Universe</h2>
          <p className="text-muted mb-0">
            Extend your trading and investment experience even further with our
            partner platforms
          </p>
        </div>

        {partners.map((partner) => (
          <div className="col-12 col-sm-6 col-md-4" key={partner.name}>
            <div className="partner-card">
              <div className="partner-mark" aria-hidden="true">
                {partner.code}
              </div>
              <p className="fw-semibold mb-1">{partner.name}</p>
              <p className="small text-muted mb-0">{partner.description}</p>
            </div>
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

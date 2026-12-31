import React from "react";
import { SIGNUP_URL } from "../config";

function OpenAccount() {
  return (
    <div className="container py-5 px-3 px-md-5 mb-4">
      <div className="row text-center justify-content-center">
        <div className="col-12 col-md-8">
          <h2 className="mt-2 fs-1">Open a PatangLab account</h2>
          <p className="text-muted mt-3">
            Modern platforms and apps, ₹0 investments, and flat ₹20 intraday
            and F&amp;O trades.
          </p>
          <a className="btn btn-primary fs-5 px-4 py-2 mt-2" href={SIGNUP_URL}>
            Sign up now
          </a>
        </div>
      </div>
    </div>
  );
}

export default OpenAccount;

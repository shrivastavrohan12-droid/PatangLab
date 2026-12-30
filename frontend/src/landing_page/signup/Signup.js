import React, { useEffect } from "react";
import { SIGNUP_URL } from "../../config";

function Signup() {
  useEffect(() => {
    window.location.replace(SIGNUP_URL);
  }, []);

  return (
    <main className="container py-5 text-center">
      <h1 className="fs-3 mb-2">Redirecting to KitePaper Sign up…</h1>
      <p className="text-muted mb-3">
        If you are not redirected automatically, continue below.
      </p>
      <a className="btn btn-primary px-4 py-2" href={SIGNUP_URL}>
        Create account
      </a>
    </main>
  );
}

export default Signup;

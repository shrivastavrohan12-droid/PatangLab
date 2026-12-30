import React from "react";
import { Link } from "react-router-dom";

function NotFound() {
  return (
    <div className="container py-5 my-5 text-center">
      <h1 className="display-5 fw-semibold">404 Not Found</h1>
      <p className="text-muted mt-2 mb-4">
        Sorry, the page you are looking for does not exist.
      </p>
      <Link className="btn btn-primary px-4" to="/">
        Back to home
      </Link>
    </div>
  );
}

export default NotFound;

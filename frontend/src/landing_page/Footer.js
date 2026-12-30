import React from "react";
import { Link } from "react-router-dom";
import { LOGIN_URL, SIGNUP_URL } from "../config";

function Footer() {
  return (
    <footer style={{ backgroundColor: "rgb(250, 250, 250)" }}>
      <div className="container border-top mt-5 py-5">
        <div className="row g-4">
          <div className="col-12 col-md-3">
            <img
              src="/media/images/logo.svg"
              style={{ width: "150px" }}
              alt="KitePaper"
              className="mb-3"
            />
            <p className="text-muted small mb-0">
              &copy; 2010 - {new Date().getFullYear()}, KitePaper. All rights
              reserved.
            </p>
          </div>
          <div className="col-6 col-md-3">
            <p className="fw-semibold mb-2">Company</p>
            <Link className="footer-link" to="/about">
              About
            </Link>
            <br />
            <Link className="footer-link" to="/product">
              Products
            </Link>
            <br />
            <Link className="footer-link" to="/pricing">
              Pricing
            </Link>
            <br />
            <Link className="footer-link" to="/support">
              Support
            </Link>
          </div>
          <div className="col-6 col-md-3">
            <p className="fw-semibold mb-2">Support</p>
            <Link className="footer-link" to="/support">
              Support portal
            </Link>
            <br />
            <Link className="footer-link" to="/pricing">
              List of charges
            </Link>
            <br />
            <Link className="footer-link" to="/product">
              Platform overview
            </Link>
          </div>
          <div className="col-12 col-md-3">
            <p className="fw-semibold mb-2">Account</p>
            <a className="footer-link" href={SIGNUP_URL}>
              Create account
            </a>
            <br />
            <a className="footer-link" href={LOGIN_URL}>
              Log in
            </a>
          </div>
        </div>
        <div className="mt-5 text-muted small">
          <p>
            KitePaper is an educational paper-trading application using
            simulated local prices and virtual funds. No real securities orders
            or money transfers are executed.
          </p>
          <p className="mb-0">
            Investments in real securities markets are subject to market risks;
            read all related documents carefully before investing.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;

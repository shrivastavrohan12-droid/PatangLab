import React from "react";
import Hero from "./Hero";
import LeftSection from "./LeftSection";
import RightSection from "./RightSection";
import Universe from "./Universe";
import { LOGIN_URL } from "../../config";

function ProductsPage() {
  return (
    <>
      <Hero />
      <LeftSection
        imageURL="/learn.svg"
        productName="PatangLab"
        productDescription="Our flagship paper-trading platform with market watch quotes, order execution, holdings analytics, and an intuitive UI."
        tryDemo={LOGIN_URL}
        learnMore="/support"
      />
      <RightSection
        imageURL="/learn.svg"
        productName="Console"
        productDescription="The central dashboard for your PatangLab account. Gain insights into your trades and investments with in-depth reports and visualisations."
        learnMore="/pricing"
      />
      <LeftSection
        imageURL="/learn.svg"
        productName="Coin"
        productDescription="Explore direct mutual funds and long-term portfolio allocation with zero hidden platform commissions."
        learnMore="/pricing"
      />
      <RightSection
        imageURL="/learn.svg"
        productName="PatangLab Connect API"
        productDescription="Build powerful trading experiences with clean HTTP/JSON APIs for portfolio tracking and simulated order workflows."
        learnMore="/support"
      />
      <LeftSection
        imageURL="/learn.svg"
        productName="Varsity mobile"
        productDescription="An easy to grasp collection of stock market lessons with in-depth coverage and illustrations broken down into bite-size cards."
        learnMore="/support"
      />
      <Universe />
    </>
  );
}

export default ProductsPage;

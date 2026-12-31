import "@testing-library/jest-dom";
import React from "react";
import { fireEvent, render, screen, within } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";

import Navbar from "./landing_page/Navbar";
import Footer from "./landing_page/Footer";
import HomePage from "./landing_page/home/HomePage";
import Signup from "./landing_page/signup/Signup";
import AboutPage from "./landing_page/about/AboutPage";
import ProductsPage from "./landing_page/products/ProductsPage";
import PricingPage from "./landing_page/pricing/PricingPage";
import SupportPage from "./landing_page/support/SupportPage";
import NotFound from "./landing_page/NotFound";

function renderRoute(initialEntry = "/") {
  return render(
    <MemoryRouter
      initialEntries={[initialEntry]}
      future={{ v7_startTransition: true, v7_relativeSplatPath: true }}
    >
      <Navbar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/product" element={<ProductsPage />} />
        <Route path="/pricing" element={<PricingPage />} />
        <Route path="/support" element={<SupportPage />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <Footer />
    </MemoryRouter>
  );
}

describe("PatangLab frontend", () => {
  test("points signup and login links to dashboard auth modes", () => {
    renderRoute("/");
    const nav = screen.getByRole("navigation");

    expect(
      within(nav).getByRole("link", { name: /^sign up$/i })
    ).toHaveAttribute("href", "http://localhost:3001?mode=signup");
    expect(
      within(nav).getByRole("link", { name: /^log in$/i })
    ).toHaveAttribute("href", "http://localhost:3001?mode=login");

    const signupLinks = screen.getAllByRole("link", { name: /sign up now/i });
    expect(signupLinks.length).toBeGreaterThanOrEqual(2);
    signupLinks.forEach((link) => {
      expect(link).toHaveAttribute("href", "http://localhost:3001?mode=signup");
    });
  });

  test("navigates across marketing pages", () => {
    renderRoute("/");
    expect(
      screen.getByRole("heading", { name: /invest in everything/i })
    ).toBeInTheDocument();

    const nav = screen.getByRole("navigation");

    fireEvent.click(within(nav).getByRole("link", { name: /^about$/i }));
    expect(
      screen.getByRole("heading", { name: /patanglab team/i })
    ).toBeInTheDocument();

    fireEvent.click(within(nav).getByRole("link", { name: /^products$/i }));
    expect(
      screen.getByRole("heading", { name: /^patanglab$/i })
    ).toBeInTheDocument();

    fireEvent.click(within(nav).getByRole("link", { name: /^pricing$/i }));
    expect(
      screen.getByRole("heading", { name: /^pricing$/i })
    ).toBeInTheDocument();
  });

  test("/signup redirects to dashboard signup URL without a local signup form", () => {
    const originalLocation = window.location;
    const replaceMock = jest.fn();
    delete window.location;
    window.location = { ...originalLocation, replace: replaceMock };

    try {
      renderRoute("/signup");
      expect(replaceMock).toHaveBeenCalledWith(
        "http://localhost:3001?mode=signup"
      );
      expect(screen.queryByLabelText(/password/i)).not.toBeInTheDocument();
      const main = screen.getByRole("main");
      expect(
        within(main).getByRole("link", { name: /create account/i })
      ).toHaveAttribute("href", "http://localhost:3001?mode=signup");
    } finally {
      window.location = originalLocation;
    }
  });

  test("filters support help topics via search input", () => {
    renderRoute("/support");
    const search = screen.getByRole("searchbox", {
      name: /search help topics/i,
    });
    fireEvent.change(search, { target: { value: "ledger" } });
    expect(screen.getByText(/virtual funds & ledger/i)).toBeInTheDocument();
    expect(screen.queryByText(/account opening/i)).not.toBeInTheDocument();
  });

  test("renders 404 page for unknown routes", () => {
    renderRoute("/unknown-route");
    expect(
      screen.getByRole("heading", { name: /404 not found/i })
    ).toBeInTheDocument();
  });

  test("collapses mobile navigation menu after clicking a route link", () => {
    renderRoute("/");
    const nav = screen.getByRole("navigation");
    const toggle = within(nav).getByRole("button", {
      name: /toggle navigation/i,
    });
    expect(toggle).toHaveAttribute("aria-expanded", "false");

    fireEvent.click(toggle);
    expect(toggle).toHaveAttribute("aria-expanded", "true");

    fireEvent.click(within(nav).getByRole("link", { name: /^about$/i }));
    expect(toggle).toHaveAttribute("aria-expanded", "false");
  });
});

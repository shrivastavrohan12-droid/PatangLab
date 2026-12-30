import React from "react";
import { Link } from "react-router-dom";
import { DASHBOARD_URL, LOGIN_URL, SIGNUP_URL } from "../../config";

const categories = [
  {
    title: "Account Opening",
    icon: "＋",
    items: [
      { label: "Create a KitePaper account", href: SIGNUP_URL },
      { label: "Starting virtual balance (₹1,00,000)", href: SIGNUP_URL },
      { label: "Log in to KitePaper", href: LOGIN_URL },
    ],
  },
  {
    title: "Orders & Trading",
    icon: "⇄",
    items: [
      { label: "Placing BUY and SELL orders", href: `${DASHBOARD_URL}/orders` },
      { label: "Viewing order history", href: `${DASHBOARD_URL}/orders` },
      { label: "Checking simulated market prices", href: DASHBOARD_URL },
    ],
  },
  {
    title: "Holdings & Positions",
    icon: "◫",
    items: [
      { label: "Viewing portfolio holdings", href: `${DASHBOARD_URL}/holdings` },
      { label: "Tracking unrealized P&L", href: `${DASHBOARD_URL}/positions` },
      { label: "Allocation chart overview", href: DASHBOARD_URL },
    ],
  },
  {
    title: "Virtual Funds & Ledger",
    icon: "₹",
    items: [
      { label: "Checking available virtual cash", href: `${DASHBOARD_URL}/funds` },
      { label: "Reviewing funds ledger entries", href: `${DASHBOARD_URL}/funds` },
      { label: "Why deposits/withdrawals are disabled", to: "/pricing" },
    ],
  },
  {
    title: "Platforms & Pricing",
    icon: "◈",
    items: [
      { label: "KitePaper overview", to: "/product" },
      { label: "Brokerage & charge schedule", to: "/pricing" },
      { label: "About KitePaper", to: "/about" },
    ],
  },
  {
    title: "Troubleshooting",
    icon: "?",
    items: [
      { label: "API offline or login issues", href: LOGIN_URL },
      { label: "Session expired — log in again", href: LOGIN_URL },
      { label: "Return to homepage", to: "/" },
    ],
  },
];

function CreateTicket({ searchQuery = "" }) {
  const query = searchQuery.trim().toLowerCase();
  const filteredCategories = query
    ? categories
        .map((category) => {
          const titleMatches = category.title.toLowerCase().includes(query);
          const matchingItems = titleMatches
            ? category.items
            : category.items.filter((item) =>
                item.label.toLowerCase().includes(query)
              );
          return matchingItems.length
            ? { ...category, items: matchingItems }
            : null;
        })
        .filter(Boolean)
    : categories;

  return (
    <div className="container py-5" id="topics">
      <div className="row g-4">
        <div className="col-12">
          <h2 className="fs-3 mb-2">
            Browse help topics{query ? ` matching “${searchQuery.trim()}”` : ""}
          </h2>
        </div>

        {filteredCategories.length ? (
          filteredCategories.map((category) => (
            <div className="col-12 col-md-6 col-lg-4" key={category.title}>
              <h3 className="fs-5 mb-3">
                <span className="me-2 text-primary" aria-hidden="true">
                  {category.icon}
                </span>
                {category.title}
              </h3>
              <ul className="list-unstyled mb-0">
                {category.items.map((item) => (
                  <li key={item.label}>
                    {item.to ? (
                      <Link className="support-topic-link" to={item.to}>
                        {item.label}
                      </Link>
                    ) : (
                      <a className="support-topic-link" href={item.href}>
                        {item.label}
                      </a>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))
        ) : (
          <div className="col-12">
            <p className="text-muted mb-0">
              No help topics matched &ldquo;{searchQuery.trim()}&rdquo;. Try
              searching for &ldquo;order&rdquo;, &ldquo;funds&rdquo;, or
              &ldquo;account&rdquo;.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

export default CreateTicket;

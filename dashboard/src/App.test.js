import "@testing-library/jest-dom";
import React from "react";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";

import AuthContext from "./components/AuthContext";
import AuthGate from "./components/AuthGate";
import Home from "./components/Home";
import api from "./api";

jest.mock("./api", () => ({
  __esModule: true,
  default: {
    get: jest.fn(),
    post: jest.fn(),
  },
}));

jest.mock("react-chartjs-2", () => ({
  Doughnut: () => <div data-testid="doughnut-chart" />,
  Bar: () => <div data-testid="bar-chart" />,
}));

const mockPortfolio = {
  account: { startingBalance: 100000, availableBalance: 98444.55 },
  holdings: [
    {
      _id: "h1",
      name: "INFY",
      qty: 1,
      avg: 1555.45,
      price: 1555.45,
      net: "0.00%",
      day: "-1.60%",
      isLoss: true,
      pnl: 0,
    },
  ],
  orders: [
    {
      _id: "660000000000000000000001",
      name: "INFY",
      qty: 1,
      price: 1555.45,
      total: 1555.45,
      mode: "BUY",
      status: "EXECUTED",
      createdAt: "2026-01-01T10:00:00.000Z",
    },
  ],
  invested: 1555.45,
  currentValue: 1555.45,
  unrealizedPnl: 0,
};

const mockQuotes = [
  { symbol: "INFY", name: "Infosys", price: 1555.45, change: -1.6 },
  { symbol: "TCS", name: "Tata Consultancy Services", price: 3194.8, change: -0.25 },
];

beforeEach(() => {
  jest.clearAllMocks();
  window.history.replaceState({}, "", "/");
  api.get.mockImplementation((url) => {
    if (url === "/market/watch") return Promise.resolve({ data: { quotes: mockQuotes } });
    if (url === "/dashboard") return Promise.resolve({ data: mockPortfolio });
    if (url === "/allHoldings") return Promise.resolve({ data: mockPortfolio.holdings });
    if (url === "/allOrders") return Promise.resolve({ data: mockPortfolio.orders });
    if (url === "/allPositions") return Promise.resolve({ data: [] });
    if (url === "/funds") {
      return Promise.resolve({
        data: {
          account: mockPortfolio.account,
          invested: 1555.45,
          currentValue: 1555.45,
          pnl: 0,
          ledger: [],
        },
      });
    }
    return Promise.resolve({ data: {} });
  });
  api.post.mockResolvedValue({ data: { _id: "ord2" } });
});

describe("PatangLab dashboard app", () => {
  test("opens auth screen in login mode by default with Back to website link", () => {
    render(
      <AuthContext.Provider
        value={{ user: null, checking: false, login: jest.fn(), logout: jest.fn() }}
      >
        <AuthGate>
          <div>Protected</div>
        </AuthGate>
      </AuthContext.Provider>
    );

    expect(
      screen.getByRole("heading", { name: /welcome back/i })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: /back to website/i })
    ).toHaveAttribute("href", "http://localhost:3000");

    fireEvent.click(
      screen.getByRole("button", { name: /new here\? create an account/i })
    );
    expect(
      screen.getByRole("heading", { name: /create your paper-trading account/i })
    ).toBeInTheDocument();
  });

  test("opens auth screen in signup mode when ?mode=signup is present", () => {
    window.history.replaceState({}, "", "/?mode=signup");

    render(
      <AuthContext.Provider
        value={{ user: null, checking: false, login: jest.fn(), logout: jest.fn() }}
      >
        <AuthGate>
          <div>Protected</div>
        </AuthGate>
      </AuthContext.Provider>
    );

    expect(
      screen.getByRole("heading", { name: /create your paper-trading account/i })
    ).toBeInTheDocument();
    expect(screen.getByLabelText(/^name$/i)).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: /back to website/i })
    ).toHaveAttribute("href", "http://localhost:3000");
  });

  test("renders portfolio summary, watchlist filtering, and order modal", async () => {
    render(
      <MemoryRouter initialEntries={["/"]}>
        <AuthContext.Provider
          value={{
            user: { id: "u1", name: "Rohan", email: "rohan@example.com" },
            checking: false,
            login: jest.fn(),
            logout: jest.fn(),
          }}
        >
          <Home />
        </AuthContext.Provider>
      </MemoryRouter>
    );

    expect(await screen.findByText(/portfolio overview/i)).toBeInTheDocument();
    expect(await screen.findByText(/Infosys/)).toBeInTheDocument();

    const search = screen.getByRole("searchbox", { name: /search stocks/i });
    fireEvent.change(search, { target: { value: "TCS" } });
    expect(screen.queryByText("INFY")).not.toBeInTheDocument();
    expect(screen.getByText("TCS")).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: /buy or sell tcs/i }));
    const dialog = screen.getByRole("dialog", { name: /place order for tcs/i });
    expect(dialog).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: /^buy$/i }));
    await waitFor(() =>
      expect(api.post).toHaveBeenCalledWith("/orders", {
        symbol: "TCS",
        quantity: 1,
        mode: "BUY",
      })
    );
    await waitFor(() =>
      expect(screen.queryByRole("dialog")).not.toBeInTheDocument()
    );
    expect(await screen.findByText(/portfolio overview/i)).toBeInTheDocument();
  });

  test("navigates between dashboard tabs and falls back on unknown path", async () => {
    render(
      <MemoryRouter initialEntries={["/unknown"]}>
        <AuthContext.Provider
          value={{
            user: { id: "u1", name: "Rohan", email: "rohan@example.com" },
            checking: false,
            login: jest.fn(),
            logout: jest.fn(),
          }}
        >
          <Home />
        </AuthContext.Provider>
      </MemoryRouter>
    );

    expect(await screen.findByText(/portfolio overview/i)).toBeInTheDocument();

    fireEvent.click(screen.getByRole("link", { name: /^orders$/i }));
    expect(await screen.findByText(/orders \(1\)/i)).toBeInTheDocument();

    fireEvent.click(screen.getByRole("link", { name: /^holdings$/i }));
    expect(await screen.findByText(/holdings \(1\)/i)).toBeInTheDocument();

    fireEvent.click(screen.getByRole("link", { name: /^funds$/i }));
    expect(await screen.findByText(/virtual funds/i)).toBeInTheDocument();
  });
});

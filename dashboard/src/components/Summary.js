import React, { useContext, useEffect, useState } from "react";
import { Doughnut } from "react-chartjs-2";
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";
import api from "../api";
import GeneralContext from "./GeneralContext";

ChartJS.register(ArcElement, Tooltip, Legend);

const money = (value) =>
  `₹${Number(value || 0).toLocaleString("en-IN", { maximumFractionDigits: 2 })}`;

const Summary = () => {
  const { portfolioVersion } = useContext(GeneralContext);
  const [data, setData] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    setError("");
    api
      .get("/dashboard")
      .then((response) => {
        if (active) setData(response.data);
      })
      .catch(() => {
        if (active) setError("Portfolio data is unavailable.");
      });
    return () => {
      active = false;
    };
  }, [portfolioVersion]);

  if (error) {
    return (
      <p className="status-message" role="alert">
        {error}
      </p>
    );
  }
  if (!data) return <p className="status-message">Loading portfolio…</p>;

  const chart = {
    labels: data.holdings.map((item) => item.name),
    datasets: [
      {
        data: data.holdings.map((item) => Number((item.price * item.qty).toFixed(2))),
        backgroundColor: [
          "#387ed1",
          "#f5a623",
          "#55a868",
          "#c44e52",
          "#8172b3",
          "#64b5cd",
          "#ff7f0e",
          "#2ca02c",
        ],
      },
    ],
  };

  return (
    <>
      <div className="username-header">
        <h6>Portfolio overview</h6>
        <p className="simulated-note">
          Paper trading with simulated local market prices
        </p>
        <hr className="divider" />
      </div>

      <div className="summary-cards">
        <div>
          <small>Available balance</small>
          <strong>{money(data.account?.availableBalance)}</strong>
        </div>
        <div>
          <small>Total investment</small>
          <strong>{money(data.invested)}</strong>
        </div>
        <div>
          <small>Portfolio value</small>
          <strong>{money(data.currentValue)}</strong>
        </div>
        <div>
          <small>Unrealized P&amp;L</small>
          <strong className={data.unrealizedPnl >= 0 ? "profit" : "loss"}>
            {money(data.unrealizedPnl)}
          </strong>
        </div>
      </div>

      {data.holdings.length ? (
        <div className="summary-grid">
          <section>
            <h3 className="title">Holdings allocation</h3>
            <div className="chart-box">
              <Doughnut
                data={chart}
                options={{
                  responsive: true,
                  maintainAspectRatio: true,
                  plugins: { legend: { position: "bottom" } },
                }}
              />
            </div>
          </section>
          <section>
            <h3 className="title">Recent orders</h3>
            {data.orders.length ? (
              <div className="recent-orders">
                {data.orders.map((order) => (
                  <div key={order._id}>
                    <span>
                      {order.name} · {order.mode} ({order.qty})
                    </span>
                    <strong className={order.mode === "BUY" ? "loss" : "profit"}>
                      {money(order.total)}
                    </strong>
                  </div>
                ))}
              </div>
            ) : (
              <p className="simulated-note">
                Place your first order from Market watch.
              </p>
            )}
          </section>
        </div>
      ) : (
        <div className="portfolio-empty">
          <h2>Your portfolio is ready.</h2>
          <p>
            You have {money(data.account?.availableBalance)} in virtual funds.
            Click <strong>Trade</strong> on any stock in Market watch to buy
            your first simulated share.
          </p>
        </div>
      )}
    </>
  );
};

export default Summary;

import React, { useContext, useEffect, useState } from "react";
import api from "../api";
import GeneralContext from "./GeneralContext";
import { VerticalGraph } from "./VerticalGraph";

const money = (value) =>
  `₹${Number(value || 0).toLocaleString("en-IN", { maximumFractionDigits: 2 })}`;

const Holdings = () => {
  const { portfolioVersion } = useContext(GeneralContext);
  const [allHoldings, setAllHoldings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    setError("");
    api
      .get("/allHoldings")
      .then((res) => {
        if (active) setAllHoldings(res.data || []);
      })
      .catch(() => {
        if (active) setError("Holdings are unavailable.");
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [portfolioVersion]);

  if (loading) {
    return (
      <div className="loading-state">
        <img src="/spool.svg" alt="" className="loading-spool" />
        <p>Loading holdings…</p>
      </div>
    );
  }
  if (error) {
    return (
      <p className="status-message" role="alert">
        {error}
      </p>
    );
  }

  const investment = allHoldings.reduce(
    (sum, stock) => sum + stock.avg * stock.qty,
    0
  );
  const currentValue = allHoldings.reduce(
    (sum, stock) => sum + stock.price * stock.qty,
    0
  );
  const pnl = currentValue - investment;

  const data = {
    labels: allHoldings.map((stock) => stock.name),
    datasets: [
      {
        label: "Stock Price (₹)",
        data: allHoldings.map((stock) => stock.price),
        backgroundColor: "rgba(43, 45, 110, 0.78)",
      },
    ],
  };

  return (
    <>
      <h3 className="title">Holdings ({allHoldings.length})</h3>

      {allHoldings.length ? (
        <>
          <div className="order-table">
            <table>
              <thead>
                <tr>
                  <th>Instrument</th>
                  <th>Qty.</th>
                  <th>Avg. cost</th>
                  <th>LTP</th>
                  <th>Cur. val</th>
                  <th>P&amp;L</th>
                  <th>Net chg.</th>
                  <th>Day chg.</th>
                </tr>
              </thead>
              <tbody>
                {allHoldings.map((stock) => {
                  const curValue = stock.price * stock.qty;
                  const rowPnl = curValue - stock.avg * stock.qty;
                  const profClass = rowPnl >= 0 ? "profit" : "loss";
                  const dayClass = String(stock.day || "").startsWith("-")
                    ? "loss"
                    : "profit";

                  return (
                    <tr key={stock._id || stock.name}>
                      <td>{stock.name}</td>
                      <td>{stock.qty}</td>
                      <td>₹{stock.avg.toFixed(2)}</td>
                      <td>₹{stock.price.toFixed(2)}</td>
                      <td>₹{curValue.toFixed(2)}</td>
                      <td className={profClass}>₹{rowPnl.toFixed(2)}</td>
                      <td className={profClass}>{stock.net}</td>
                      <td className={dayClass}>{stock.day}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          <div className="holdings-summary row">
            <div className="col">
              <h5>{money(investment)}</h5>
              <p>Total investment</p>
            </div>
            <div className="col">
              <h5>{money(currentValue)}</h5>
              <p>Current value</p>
            </div>
            <div className="col">
              <h5 className={pnl >= 0 ? "profit" : "loss"}>
                {money(pnl)} (
                {investment ? ((pnl / investment) * 100).toFixed(2) : "0.00"}%)
              </h5>
              <p>P&amp;L</p>
            </div>
          </div>

          <div className="chart-section">
            <VerticalGraph data={data} />
          </div>
        </>
      ) : (
        <div className="portfolio-empty">
          <img src="/empty-state.svg" alt="" className="empty-illustration" />
          <h2>No holdings yet.</h2>
          <p>Buy a stock from Market watch to start building your portfolio.</p>
        </div>
      )}
    </>
  );
};

export default Holdings;

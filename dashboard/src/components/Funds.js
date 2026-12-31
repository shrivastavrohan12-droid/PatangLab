import React, { useContext, useEffect, useState } from "react";
import api from "../api";
import GeneralContext from "./GeneralContext";

const money = (value) =>
  `₹${Number(value || 0).toLocaleString("en-IN", { maximumFractionDigits: 2 })}`;

const Funds = () => {
  const { portfolioVersion } = useContext(GeneralContext);
  const [data, setData] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    setError("");
    api
      .get("/funds")
      .then(({ data: response }) => {
        if (active) setData(response);
      })
      .catch(() => {
        if (active) setError("Funds data is unavailable.");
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
  if (!data) {
    return (
      <div className="loading-state">
        <img src="/spool.svg" alt="" className="loading-spool" />
        <p>Loading funds…</p>
      </div>
    );
  }

  return (
    <>
      <h3 className="title">Virtual funds</h3>
      <p className="simulated-note">
        This is a paper-trading account. Deposits and withdrawals are disabled.
      </p>
      <div className="summary-cards">
        <div>
          <small>Starting balance</small>
          <strong>{money(data.account?.startingBalance)}</strong>
        </div>
        <div>
          <small>Available balance</small>
          <strong>{money(data.account?.availableBalance)}</strong>
        </div>
        <div>
          <small>Invested</small>
          <strong>{money(data.invested)}</strong>
        </div>
        <div>
          <small>Total P&amp;L</small>
          <strong className={data.pnl >= 0 ? "profit" : "loss"}>
            {money(data.pnl)}
          </strong>
        </div>
      </div>

      <h3 className="title">Funds ledger</h3>
      {data.ledger?.length ? (
        <div className="order-table">
          <table>
            <thead>
              <tr>
                <th>Date</th>
                <th>Type</th>
                <th>Instrument</th>
                <th>Amount</th>
                <th>Balance after</th>
              </tr>
            </thead>
            <tbody>
              {data.ledger.map((entry) => (
                <tr key={entry._id}>
                  <td>{new Date(entry.createdAt).toLocaleString()}</td>
                  <td>{entry.type.replace("_", " ")}</td>
                  <td>{entry.symbol || "-"}</td>
                  <td className={entry.amount >= 0 ? "profit" : "loss"}>
                    {money(entry.amount)}
                  </td>
                  <td>{money(entry.balanceAfter)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="portfolio-empty">
          <img src="/empty-state.svg" alt="" className="empty-illustration" />
          <h2>No ledger entries yet.</h2>
          <p>Your virtual balance changes will be recorded here.</p>
        </div>
      )}
    </>
  );
};

export default Funds;

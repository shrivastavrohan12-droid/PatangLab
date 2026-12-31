import React, { useContext, useEffect, useState } from "react";
import api from "../api";
import GeneralContext from "./GeneralContext";

const Positions = () => {
  const { portfolioVersion } = useContext(GeneralContext);
  const [positions, setPositions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    setError("");
    api
      .get("/allPositions")
      .then(({ data }) => {
        if (active) setPositions(data || []);
      })
      .catch(() => {
        if (active) setError("Positions are unavailable.");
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
        <p>Loading positions…</p>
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

  return (
    <>
      <h3 className="title">Positions ({positions.length})</h3>
      {positions.length ? (
        <div className="order-table">
          <table>
            <thead>
              <tr>
                <th>Instrument</th>
                <th>Buy qty.</th>
                <th>Sell qty.</th>
                <th>Net qty.</th>
                <th>Avg.</th>
                <th>LTP</th>
                <th>Realized P&amp;L</th>
                <th>Unrealized P&amp;L</th>
              </tr>
            </thead>
            <tbody>
              {positions.map((item) => (
                <tr key={item.name}>
                  <td>{item.name}</td>
                  <td>{item.buyQty}</td>
                  <td>{item.sellQty}</td>
                  <td>{item.netQty}</td>
                  <td>₹{item.avg.toFixed(2)}</td>
                  <td>₹{item.price.toFixed(2)}</td>
                  <td className={item.realizedPnl >= 0 ? "profit" : "loss"}>
                    ₹{item.realizedPnl.toFixed(2)}
                  </td>
                  <td className={item.unrealizedPnl >= 0 ? "profit" : "loss"}>
                    ₹{item.unrealizedPnl.toFixed(2)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="portfolio-empty">
          <img src="/empty-state.svg" alt="" className="empty-illustration" />
          <h2>No positions yet.</h2>
          <p>Your executed paper trades will appear here.</p>
        </div>
      )}
    </>
  );
};

export default Positions;

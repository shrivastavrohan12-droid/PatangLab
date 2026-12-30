import React, { useContext, useEffect, useState } from "react";
import { Tooltip, Grow } from "@mui/material";
import { KeyboardArrowDown, KeyboardArrowUp } from "@mui/icons-material";
import api from "../api";
import GeneralContext from "./GeneralContext";

const WatchList = () => {
  const [stocks, setStocks] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    api
      .get("/market/watch")
      .then(({ data }) => {
        if (active) setStocks(data.quotes || []);
      })
      .catch(() => {
        if (active) setError("Could not load market watch.");
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const visible = stocks.filter((stock) =>
    `${stock.symbol} ${stock.name}`.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <aside className="watchlist-container" aria-label="Market watch">
      <div className="watchlist-heading">
        Market watch <small>Simulated local prices</small>
      </div>
      <div className="search-container">
        <input
          type="search"
          placeholder="Search stocks (e.g. INFY)"
          aria-label="Search stocks"
          className="search"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />
        <span className="counts">
          {visible.length} / {stocks.length}
        </span>
      </div>

      {loading ? (
        <p className="empty-watchlist">Loading stocks…</p>
      ) : error ? (
        <p className="empty-watchlist" role="alert">
          {error}
        </p>
      ) : visible.length ? (
        <ul className="list">
          {visible.map((stock) => (
            <WatchListItem stock={stock} key={stock.symbol} />
          ))}
        </ul>
      ) : (
        <p className="empty-watchlist">No matching stocks.</p>
      )}
    </aside>
  );
};

const WatchListItem = ({ stock }) => {
  const { openBuyWindow } = useContext(GeneralContext);
  const down = stock.change < 0;

  return (
    <li className="watchlist-item">
      <div className="item">
        <div className="item-name">
          <p className={down ? "down" : "up"}>{stock.symbol}</p>
          <small>{stock.name}</small>
        </div>
        <div className="itemInfo">
          <span className="percent">{stock.change.toFixed(2)}%</span>
          {down ? (
            <KeyboardArrowDown className="down" fontSize="small" />
          ) : (
            <KeyboardArrowUp className="up" fontSize="small" />
          )}
          <span className="price">₹{stock.price.toFixed(2)}</span>
          <Tooltip
            title={`Buy or sell ${stock.symbol}`}
            placement="top"
            arrow
            TransitionComponent={Grow}
          >
            <button
              type="button"
              className="buy trade-btn"
              onClick={() => openBuyWindow(stock)}
            >
              Trade
            </button>
          </Tooltip>
        </div>
      </div>
    </li>
  );
};

export default WatchList;

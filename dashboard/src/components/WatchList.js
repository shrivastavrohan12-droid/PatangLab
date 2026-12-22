import React, { useContext, useEffect, useState } from "react";
import { Tooltip, Grow } from "@mui/material";
import { KeyboardArrowDown, KeyboardArrowUp } from "@mui/icons-material";
import api from "../api";
import GeneralContext from "./GeneralContext";

const WatchList = () => {
  const [stocks, setStocks] = useState([]);
  const [search, setSearch] = useState("");
  useEffect(() => { api.get("/market/watch").then(({ data }) => setStocks(data.quotes)).catch(() => setStocks([])); }, []);
  const visible = stocks.filter((stock) => `${stock.symbol} ${stock.name}`.toLowerCase().includes(search.toLowerCase()));
  return <aside className="watchlist-container"><div className="watchlist-heading">Market watch <small>Simulated local prices</small></div><div className="search-container"><input type="search" placeholder="Search stocks" className="search" value={search} onChange={(event) => setSearch(event.target.value)} /><span className="counts">{visible.length} / {stocks.length}</span></div><ul className="list">{visible.map((stock) => <WatchListItem stock={stock} key={stock.symbol} />)}</ul>{!visible.length && <p className="empty-watchlist">No matching stocks.</p>}</aside>;
};

const WatchListItem = ({ stock }) => {
  const [actions, setActions] = useState(false);
  const context = useContext(GeneralContext);
  const down = stock.change < 0;
  return <li onMouseEnter={() => setActions(true)} onMouseLeave={() => setActions(false)}><div className="item"><p className={down ? "down" : "up"}>{stock.symbol}</p><div className="itemInfo"><span className="percent">{stock.change.toFixed(2)}%</span>{down ? <KeyboardArrowDown className="down" /> : <KeyboardArrowUp className="up" />}<span className="price">₹{stock.price.toFixed(2)}</span></div></div>{actions && <span className="actions"><span><Tooltip title="Trade" placement="top" arrow TransitionComponent={Grow}><button className="buy" onClick={() => context.openBuyWindow(stock)}>Trade</button></Tooltip></span></span>}</li>;
};
export default WatchList;

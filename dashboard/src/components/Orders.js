import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api";

const Orders = () => {
  const [orders, setOrders] = useState([]); const [mode, setMode] = useState(""); const [search, setSearch] = useState(""); const [error, setError] = useState("");
  useEffect(() => { const params = {}; if (mode) params.mode = mode; if (search.trim()) params.search = search.trim(); api.get("/allOrders", { params }).then(({ data }) => setOrders(data)).catch(() => setError("Orders are unavailable. Start the backend and check the database connection.")); }, [mode, search]);
  if (error) return <p className="status-message" role="alert">{error}</p>;
  return <><h3 className="title">Orders ({orders.length})</h3><div className="order-filters"><input placeholder="Search symbol" value={search} onChange={(event) => setSearch(event.target.value)} /><select value={mode} onChange={(event) => setMode(event.target.value)}><option value="">All orders</option><option value="BUY">Buy</option><option value="SELL">Sell</option></select></div>{orders.length ? <div className="order-table"><table><thead><tr><th>Order ID</th><th>Time</th><th>Instrument</th><th>Type</th><th>Qty.</th><th>Price</th><th>Value</th><th>Status</th></tr></thead><tbody>{orders.map((order) => <tr key={order._id}><td title={order._id}>{order._id.slice(-8).toUpperCase()}</td><td>{new Date(order.createdAt).toLocaleString()}</td><td>{order.name}</td><td className={order.mode === "BUY" ? "profit" : "loss"}>{order.mode}</td><td>{order.qty}</td><td>₹{order.price.toFixed(2)}</td><td>₹{order.total.toFixed(2)}</td><td>{order.status}</td></tr>)}</tbody></table></div> : <div className="portfolio-empty"><h2>No matching orders.</h2><p>Use Market watch to execute a paper trade.</p><Link to="/" className="btn">Back to dashboard</Link></div>}</>;
};
export default Orders;

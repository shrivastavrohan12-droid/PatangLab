import React, { useContext, useState } from "react";
import api from "../api";
import GeneralContext from "./GeneralContext";
import "./BuyActionWindow.css";

const BuyActionWindow = ({ stock }) => {
  const context = useContext(GeneralContext);
  const [qty, setQty] = useState(1);
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const submitOrder = async (mode) => {
    setError("");
    setIsSubmitting(true);
    try {
      await api.post("/orders", { symbol: stock.symbol, quantity: Number(qty), mode });
      context.closeBuyWindow();
    } catch (requestError) {
      setError(requestError.response?.data?.error || "Order failed. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="container" id="buy-window" role="dialog" aria-modal="true" aria-label={`Place order for ${stock.symbol}`}>
      <div className="regular-order"><div className="inputs">
        <fieldset><legend>Qty.</legend><input type="number" min="1" name="qty" value={qty} onChange={(event) => setQty(event.target.value)} /></fieldset>
        <fieldset><legend>{stock.symbol} market price</legend><input type="text" value={`₹${stock.price.toFixed(2)}`} readOnly /></fieldset>
      </div></div>
      {error && <p className="order-error" role="alert">{error}</p>}
      <div className="buttons"><span>Estimated value ₹{(Number(qty || 0) * stock.price).toFixed(2)}</span><div>
        <button type="button" className="btn btn-blue" disabled={isSubmitting} onClick={() => submitOrder("BUY")}>Buy</button>
        <button type="button" className="btn btn-red" disabled={isSubmitting} onClick={() => submitOrder("SELL")}>Sell</button>
        <button type="button" className="btn btn-grey" disabled={isSubmitting} onClick={context.closeBuyWindow}>Cancel</button>
      </div></div>
    </div>
  );
};

export default BuyActionWindow;

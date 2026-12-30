import React, { useContext, useEffect, useState } from "react";
import api from "../api";
import GeneralContext from "./GeneralContext";
import "./BuyActionWindow.css";

const formatINR = (value) =>
  `₹${Number(value || 0).toLocaleString("en-IN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;

const BuyActionWindow = ({ stock }) => {
  const { closeBuyWindow, refreshPortfolio } = useContext(GeneralContext);
  const [qty, setQty] = useState(1);
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === "Escape" && !isSubmitting) closeBuyWindow();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [closeBuyWindow, isSubmitting]);

  const parsedQty = Number(qty);
  const estimatedValue =
    Number.isFinite(parsedQty) && parsedQty > 0 ? parsedQty * stock.price : 0;

  const submitOrder = async (mode) => {
    setError("");
    if (!Number.isInteger(parsedQty) || parsedQty < 1) {
      setError("Enter a whole-share quantity of at least 1.");
      return;
    }
    setIsSubmitting(true);
    try {
      await api.post("/orders", {
        symbol: stock.symbol,
        quantity: parsedQty,
        mode,
      });
      refreshPortfolio();
      closeBuyWindow();
    } catch (requestError) {
      setError(
        requestError.response?.data?.error ||
          "Order failed. Please try again."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div
      className="order-modal-backdrop"
      onClick={() => {
        if (!isSubmitting) closeBuyWindow();
      }}
    >
      <div
        className="order-modal"
        id="buy-window"
        role="dialog"
        aria-modal="true"
        aria-label={`Place order for ${stock.symbol}`}
        onClick={(event) => event.stopPropagation()}
      >
        <div className="order-modal-header">
          <div>
            <h3>{stock.symbol}</h3>
            <p>{stock.name}</p>
          </div>
          <span className={stock.change < 0 ? "down" : "up"}>
            {formatINR(stock.price)} ({stock.change.toFixed(2)}%)
          </span>
        </div>

        <div className="regular-order">
          <div className="inputs">
            <fieldset>
              <legend>Qty.</legend>
              <input
                type="number"
                min="1"
                step="1"
                name="qty"
                value={qty}
                onChange={(event) => setQty(event.target.value)}
                autoFocus
              />
            </fieldset>
            <fieldset>
              <legend>Market price</legend>
              <input type="text" value={formatINR(stock.price)} readOnly />
            </fieldset>
          </div>
          {error && (
            <p className="order-error" role="alert">
              {error}
            </p>
          )}
        </div>

        <div className="order-modal-footer">
          <span className="order-estimate">
            Est. value <strong>{formatINR(estimatedValue)}</strong>
          </span>
          <div className="order-actions">
            <button
              type="button"
              className="btn btn-blue"
              disabled={isSubmitting}
              onClick={() => submitOrder("BUY")}
            >
              {isSubmitting ? "Placing…" : "Buy"}
            </button>
            <button
              type="button"
              className="btn btn-red"
              disabled={isSubmitting}
              onClick={() => submitOrder("SELL")}
            >
              Sell
            </button>
            <button
              type="button"
              className="btn btn-grey"
              disabled={isSubmitting}
              onClick={closeBuyWindow}
            >
              Cancel
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BuyActionWindow;

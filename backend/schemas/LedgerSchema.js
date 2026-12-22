const { Schema, Types } = require("mongoose");

const LedgerSchema = new Schema({
  userId: { type: Types.ObjectId, ref: "user", required: true, index: true },
  type: { type: String, enum: ["OPENING_BALANCE", "BUY", "SELL"], required: true },
  amount: { type: Number, required: true },
  balanceAfter: { type: Number, required: true },
  symbol: { type: String, trim: true },
  orderId: { type: Types.ObjectId, ref: "order" },
}, { timestamps: true });

module.exports = { LedgerSchema };

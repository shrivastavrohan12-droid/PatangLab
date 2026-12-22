const { Schema, Types } = require("mongoose");

const OrdersSchema = new Schema(
  {
    userId: { type: Types.ObjectId, ref: "user", required: true, index: true },
    name: { type: String, required: true, trim: true, uppercase: true },
    qty: { type: Number, required: true, min: 1 },
    price: { type: Number, required: true, min: 0 },
    mode: { type: String, required: true, enum: ["BUY", "SELL"] },
    total: { type: Number, required: true, min: 0 },
    status: { type: String, required: true, default: "EXECUTED", enum: ["EXECUTED", "REJECTED"] },
  },
  { timestamps: true }
);

module.exports = { OrdersSchema };

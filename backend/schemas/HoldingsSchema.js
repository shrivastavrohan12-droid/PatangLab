const { Schema, Types } = require("mongoose");

const HoldingsSchema = new Schema({
  userId: { type: Types.ObjectId, ref: "user", index: true },
  name: String,
  qty: Number,
  avg: Number,
  price: Number,
  net: String,
  day: String,
  isLoss: { type: Boolean, default: false },
}, { timestamps: true });

module.exports = { HoldingsSchema };

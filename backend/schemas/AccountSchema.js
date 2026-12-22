const { Schema, Types } = require("mongoose");

const AccountSchema = new Schema({
  userId: { type: Types.ObjectId, ref: "user", required: true, unique: true, index: true },
  startingBalance: { type: Number, required: true, default: 100000, min: 0 },
  availableBalance: { type: Number, required: true, default: 100000, min: 0 },
}, { timestamps: true });

module.exports = { AccountSchema };

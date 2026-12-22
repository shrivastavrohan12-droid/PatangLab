const { model } = require("mongoose");
const { LedgerSchema } = require("../schemas/LedgerSchema");
module.exports = { LedgerModel: model("ledger", LedgerSchema) };

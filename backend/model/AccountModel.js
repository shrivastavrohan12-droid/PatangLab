const { model } = require("mongoose");
const { AccountSchema } = require("../schemas/AccountSchema");
module.exports = { AccountModel: model("account", AccountSchema) };

const { model } = require("mongoose");
const { UserSchema } = require("../schemas/UserSchema");
module.exports = { UserModel: model("user", UserSchema) };

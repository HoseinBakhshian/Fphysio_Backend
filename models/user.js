const mongoose = require("mongoose");

const Schema = mongoose.Schema;

const userSchema = new Schema({
  userName: { type: "String", required: true },
  Password: { type: "String", required: true },
  Role: { type: "String", required: true },
  lastLogIn: { type: "String" },
});

module.exports = mongoose.model("user", userSchema);

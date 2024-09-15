const mongoose = require("mongoose");

const Schema = mongoose.Schema;

const userSchema = new Schema({
  Services: [String],
  Employees: [String],
});

module.exports = mongoose.model("clinic", userSchema);

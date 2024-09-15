const mongoose = require("mongoose");

const Schema = mongoose.Schema;

const userSchema = new Schema({
  nationalID: { type: "String", required: true },
  fullName: { type: "String", required: true },
  phoneNumber: { type: "String", required: true },
  Date: { type: "String", required: true },
  Time: { type: "String", required: true },
  Services: [String],
  Price: { type: "String" },
  paymentDate: { type: "String" },
  Info: { type: "String" },
});

module.exports = mongoose.model("archive", userSchema);

const mongoose = require("mongoose");

const Schema = mongoose.Schema;

const userSchema = new Schema({
  nationalID: { type: "String", required: true },
  fullName: { type: "String", required: true },
  birthDate: { type: "String", required: true },
  phoneNumber: { type: "String", required: true },
  assessments: [
    {
      assessor: { type: "String", required: true },
      assessmentDate: { type: "String", required: true },
      assessment: { type: "String", required: true },
    },
  ],
});

module.exports = mongoose.model("patients", userSchema);

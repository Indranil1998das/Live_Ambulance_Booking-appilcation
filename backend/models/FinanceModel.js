const mongoose = require("mongoose");
const financeSchema = new mongoose.Schema({
  platformCharge: {
    type: Number,
    required: true,
  },
  tex: {
    type: Number,
    required: true,
  },
  state: {
    type: String,
    required: true,
  },
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model("finance_information", financeSchema);

const mongoose = require("mongoose");
const requestForCaptainSchema = new mongoose.Schema(
  {
    captainInfo: {
      type: Object,
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("request_for_captain", requestForCaptainSchema);

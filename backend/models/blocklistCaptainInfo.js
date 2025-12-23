const mongoose = require("mongoose");

const blacklistTokenSchema = new mongoose.Schema({
  captainId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "captain_information",
    required: true,
  },
  createdAt: {
    type: Date,
    default: Date.now,
    expires: 86400,
  },
});

module.exports = mongoose.model("BlacklistToken", blacklistTokenSchema);

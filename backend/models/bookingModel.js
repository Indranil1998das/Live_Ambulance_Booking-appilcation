const mongoose = require("mongoose");
const bookingSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "user_information",
    required: true,
  },
  userName: {
    type: Object,
    required: true,
  },
  userPhoneNumber: {
    type: Number,
    required: true,
  },
  selectedCaptain: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "captain_information",
    required: true,
  },
  selectedCaptainName: {
    type: Object,
    required: true,
  },
  selectedCaptainPhoneNumber: {
    type: Number,
    required: true,
  },
  pickup: {
    type: String,
    required: true,
  },
  pickupCoordinate: {
    type: Object,
    require: true,
  },
  destination: {
    type: String,
    required: true,
  },
  destinationCoordinate: {
    type: Object,
    require: true,
  },
  fare: {
    type: Number,
    required: true,
  },

  status: {
    type: String,
    enum: ["pending", "accepted", "completed", "cancelled"],
    default: "pending",
  },

  howCancelledThisBooking: {
    type: String,
  },

  distance: {
    type: Number,
  }, // in meters

  paymentID: {
    type: String,
  },
  orderId: {
    type: String,
  },
  signature: {
    type: String,
  },
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model("booking_Infomation", bookingSchema);

const {
  createbooking,
  pendingBookingInfo,
  allPendingBookingInfo,
  acceptedBookingInfoForUser,
  acceptedBookingInfoForCaptain,
  getBookingInfoForUser,
  getBookingInfoForCaptain,
  confirmBookingFromCaptainSide,
  completedBookingFromCaptainSide,
  cancelBookingFromCaptainSide,
  cancelBookingFromUserSide,
} = require("../controllers/bookingControllers");
const { authorizedCheck } = require("../middleware/authorizedCheck");
const ex = require("express");
const route = ex.Router();

route.route("/booking/create").post(authorizedCheck, createbooking);
route.route("/booking/pending").get(authorizedCheck, pendingBookingInfo);
route.route("/booking/pending/all").get(authorizedCheck, allPendingBookingInfo);
route.route("/user/booking/info").get(authorizedCheck, getBookingInfoForUser);
route
  .route("/booking/accepted")
  .get(authorizedCheck, acceptedBookingInfoForUser);
route
  .route("/booking/accepted/captain")
  .get(authorizedCheck, acceptedBookingInfoForCaptain);
route
  .route("/captain/booking/info")
  .get(authorizedCheck, getBookingInfoForCaptain);
route
  .route("/booking/confirm")
  .put(authorizedCheck, confirmBookingFromCaptainSide);
route
  .route("/booking/completed")
  .put(authorizedCheck, completedBookingFromCaptainSide);
route
  .route("/booking/cancel/captain")
  .put(authorizedCheck, cancelBookingFromCaptainSide);
route
  .route("/booking/cancel/user")
  .put(authorizedCheck, cancelBookingFromUserSide);
module.exports = route;

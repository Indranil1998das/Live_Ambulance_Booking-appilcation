const {
  getAllBookinfo,
  getLast24HoursBookingInfo,
  getAllCaptainsInfo,
  getAllRequestForCaptain,
  getAllUsersInfo,
  updateStatusIForCaptainRequest,
  updateUserToAdmin,
  createFinance,
} = require("../controllers/adminControllers");
const {
  authorizedCheck,
  adminCheck,
} = require("../middleware/authorizedCheck");
const { createCaptainAccount } = require("../controllers/captainControllers");
const ex = require("express");
const route = ex.Router();
route
  .route("/all/booking-info")
  .get(authorizedCheck, adminCheck, getAllBookinfo);
route
  .route("/last/24/booking-info")
  .get(authorizedCheck, adminCheck, getLast24HoursBookingInfo);
route
  .route("/all/captains-info")
  .get(authorizedCheck, adminCheck, getAllCaptainsInfo);
route
  .route("/all/users-info")
  .get(authorizedCheck, adminCheck, getAllUsersInfo);
route
  .route("/requests/captains")
  .get(authorizedCheck, adminCheck, getAllRequestForCaptain);
route
  .route("/captain/request/status/:id")
  .put(
    authorizedCheck,
    adminCheck,
    updateStatusIForCaptainRequest,
    createCaptainAccount
  );
route
  .route("/update/admin/:id")
  .put(authorizedCheck, adminCheck, updateUserToAdmin);

route.route("/update/charges").post(authorizedCheck, adminCheck, createFinance);
module.exports = route;

const {
  sendCaptainInfoForCheck,
  getCaptainInRadius,
} = require("../controllers/captainControllers");
const { authorizedCheck } = require("../middleware/authorizedCheck");
const ex = require("express");
const route = ex.Router();
route.route("/captain/profile/create").post(sendCaptainInfoForCheck);
route.route("/captains/nearby").get(authorizedCheck, getCaptainInRadius);

module.exports = route;

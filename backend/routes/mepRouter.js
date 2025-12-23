const {
  getCoordinate,
  getDistanceAndTime,
  getSuggestions,
  getAddressCoordinate,
  getHostipalSuggestions,
} = require("../controllers/mapControllers");
const { authorizedCheck } = require("../middleware/authorizedCheck");
const ex = require("express");
const route = ex.Router();
route.route("/coordinates").get(authorizedCheck, getCoordinate);
route.route("/distance-time").get(authorizedCheck, getDistanceAndTime);
route.route("/suggestions").get(authorizedCheck, getSuggestions);
route.route("/address/coordinates").get(authorizedCheck, getAddressCoordinate);
route
  .route("/suggestions/hospital/:name")
  .get(authorizedCheck, getHostipalSuggestions);

module.exports = route;

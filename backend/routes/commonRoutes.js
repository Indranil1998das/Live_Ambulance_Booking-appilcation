const {
  Login,
  Logout,
  LoggedProfileInformetion,
} = require("../controllers/commonController");
const { authorizedCheck } = require("../middleware/authorizedCheck");
const ex = require("express");
const route = ex.Router();
route.route("/common/login").post(Login);
route.route("/common/logout").put(authorizedCheck, Logout);
route
  .route("/common/profile/logged")
  .get(authorizedCheck, LoggedProfileInformetion);
module.exports = route;

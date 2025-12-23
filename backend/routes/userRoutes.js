const { createUser } = require("../controllers/userControllers");
const ex = require("express");
const route = ex.Router();
route.route("/user/new").post(createUser);

module.exports = route;

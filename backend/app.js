const ex = require("express");
const dotenv = require("dotenv");
var cookieParser = require("cookie-parser");
const app = ex();
const ErrorHandler = require("./util/errorHandler");
const bodyParser = require("body-parser");
const userRoutes = require("./routes/userRoutes");
const captainRoutes = require("./routes/captainRouter");
const commonRoutes = require("./routes/commonRoutes");
const mapRoutes = require("./routes/mepRouter");
const bookingRoutes = require("./routes/bookingRouter");
const adminRoutes = require("./routes/adminRouter");
const errorMiddleware = require("./middleware/errorMiddleware");
app.use(bodyParser.json({ limit: "200mb" }));
app.use(cookieParser());
dotenv.config();
app.use(
  "/api/v1",
  userRoutes,
  adminRoutes,
  captainRoutes,
  commonRoutes,
  mapRoutes,
  bookingRoutes
);
app.all("*", (req, res, next) => {
  return next(
    new ErrorHandler(404, `Can't found ${req.originalUrl} on our server`)
  );
});
app.use(errorMiddleware);
module.exports = app;

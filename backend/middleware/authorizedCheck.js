const ErrorHandler = require("../util/errorHandler");
const JSONwebtoken = require("jsonwebtoken");
const userSchema = require("../models/userModel");
const captainSchema = require("../models/captainModel");
exports.authorizedCheck = async (req, res, next) => {
  const token = req.cookies.token;
  if (!token) {
    return next(
      new ErrorHandler(401, "You are not logged in. Please login to access.")
    );
  }

  const decoded = JSONwebtoken.verify(
    token,
    process.env.SECRET_CODE,
    (err, decoded) => {
      if (err) {
        return next(new ErrorHandler(401, "Your token is invalid or expired."));
      }
      return decoded;
    }
  );
  if (!decoded) {
    return next(new ErrorHandler(401, "Your token is invalid or expired."));
  }
  const id = decoded.id;
  const dataUser = await userSchema
    .findById(id)
    .select("+password")
    .select("-socketId");
  const dataCaptain = await captainSchema
    .findById(id)
    .select("+password")
    .select("-socketId");
  if (!dataUser && !dataCaptain) {
    return next(new ErrorHandler(404, "logged user is not found"));
  }

  if (dataUser && !dataCaptain) {
    req.data = dataUser;
  } else if (dataCaptain && !dataUser) {
    req.data = dataCaptain;
  }
  next();
};

exports.adminCheck = async (req, res, next) => {
  const data = req.data;
  if (data.role !== "Admin") {
    return next(new ErrorHandler(401, "Admin can access this page"));
  }
  req.data = data;
  next();
};

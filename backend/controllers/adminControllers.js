const userModel = require("../models/userModel");
const captainModel = require("../models/captainModel");
const bookingModel = require("../models/bookingModel");
const financeModel = require("../models/FinanceModel");
const requestForCaptainModel = require("../models/requestForCaptainModel");
const sendEmailToCaptainId = require("../util/sendEmailToCaptainId");
const ErrorHandler = require("../util/errorHandler");

exports.updateStatusIForCaptainRequest = async (req, res, next) => {
  try {
    const id = req.params.id;
    const { status } = req.query;
    const data = await requestForCaptainModel.findById(id);
    if (!data) {
      return next(
        new ErrorHandler(
          404,
          "This id is not present in our database or already update."
        )
      );
    }
    if (!status) {
      return next(new ErrorHandler(400, "Please give status."));
    }
    const email = data.captainInfo.email;
    let message = null;
    if (status === "approved") {
      const urlToLogin = `http://localhost:5000/api/v1/login`;
      message = ` Your account was "approved" so go to below URL to Login your account :-----\n\n${urlToLogin} \n\n
        your Login id :  ${email} 
        `;
    } else {
      message =
        "Your accouny was rejected due to provied bad Information, Please check your Information....";
    }
    try {
      await sendEmailToCaptainId(email, message);
    } catch (err) {
      return next(new ErrorHandler(err.message));
    }
    await requestForCaptainModel.findByIdAndDelete(id);
    if (status === "approved") {
      req.data = {
        captainData: data.captainInfo,
        request_id: data._id,
      };
      next();
    } else {
      res.status(200).json({
        message: "Successfully Update ",
        request_id: data._id,
        data: null,
      });
    }
  } catch (err) {
    return next(new ErrorHandler(400, err));
  }
};

exports.getAllRequestForCaptain = async (req, res, next) => {
  try {
    const requestData = await requestForCaptainModel.find();
    return res.status(200).json({
      success: true,
      requestData: requestData,
    });
  } catch (err) {
    return next(new ErrorHandler(400, err));
  }
};

exports.getAllCaptainsInfo = async (req, res, next) => {
  try {
    const data = await captainModel.find();
    const dataCount = data.length;
    return res.status(200).json({
      data,
      count: dataCount,
    });
  } catch (err) {
    return next(new ErrorHandler(400, err));
  }
};

exports.getAllUsersInfo = async (req, res, next) => {
  try {
    const data = await userModel.find({ role: "User" });
    const dataCount = data.length;
    return res.status(200).json({
      data,
      count: dataCount,
    });
  } catch (err) {
    return next(new ErrorHandler(400, err));
  }
};

exports.getLast24HoursBookingInfo = async (req, res, next) => {
  try {
    const now = new Date();
    const last24Hours = new Date(now.getTime() - 24 * 60 * 60 * 1000);
    const data = await bookingModel.find({ createdAt: { $gte: last24Hours } });
    const dataCount = data.length;
    return res.status(200).json({
      data,
      count: dataCount,
    });
  } catch (err) {
    return next(new ErrorHandler(400, err));
  }
};

exports.getAllBookinfo = async (req, res, next) => {
  try {
    const data = await bookingModel.find();
    const dataCount = data.length;
    return res.status(200).json({
      data,
      count: dataCount,
    });
  } catch (err) {
    return next(new ErrorHandler(400, err));
  }
};

exports.updateUserToAdmin = async (req, res, next) => {
  try {
    const userId = req.params.id;
    const userInfo = await userModel.findById(userId);
    if (!userInfo) {
      return next(
        new ErrorHandler(
          404,
          "User not found. Please check the username and try again."
        )
      );
    }
    userInfo.role = "Admin";
    await userInfo.save();
    return res.status(200).json({
      userInfo,
    });
  } catch (err) {
    return next(new ErrorHandler(400, err));
  }
};

exports.createFinance = async (req, res, next) => {
  try {
    const { platformCharge, tex, state } = req.body;
    console.log(platformCharge);
    let data = await financeModel.findOne({ state: state });
    if (!platformCharge && !tex && !state) {
      return next(new ErrorHandler(406, "please provied all required fildes"));
    }
    if (data) {
      data.platformCharge = platformCharge;
      data.tex = tex;
      await data.save();
    } else {
      data = await financeModel.create({
        platformCharge: platformCharge,
        tex: tex,
        state: state,
      });
    }
    return res.status(200).json({
      data,
    });
  } catch (err) {
    return next(new ErrorHandler(400, err));
  }
};

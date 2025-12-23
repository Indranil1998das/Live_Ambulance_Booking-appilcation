const captainSchema = require("../models/captainModel");
const userSchema = require("../models/userModel");
const ErrorHandler = require("../util/errorHandler");
const tokenTosaveIntoCookies = require("../util/tokenTosaveIntoCookies");
exports.Login = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return next(new ErrorHandler(400, "Please fill all require data"));
    }
    const dataUser = await userSchema
      .findOne({ email: email })
      .select("+password");
    const dataCaptain = await captainSchema
      .findOne({ email: email })
      .select("+password");
    if (!dataUser && !dataCaptain) {
      return next(
        new ErrorHandler(
          404,
          "This email or password is not found in our database."
        )
      );
    }

    if (dataUser && !dataCaptain) {
      if (dataUser.status === "active") {
        return next(new ErrorHandler(406, "This user already login."));
      }
      const isPasswordCheck = await dataUser.comparePassword(password);
      if (!isPasswordCheck) {
        return next(
          new ErrorHandler(
            406,
            "This email or password is not found in our database."
          )
        );
      }
      await dataUser.save();
      tokenTosaveIntoCookies(dataUser, 202, res);
    }

    if (dataCaptain && !dataUser) {
      if (dataCaptain.status === "active") {
        return next(new ErrorHandler(406, "This user already login."));
      }
      const isPasswordCheck = await dataCaptain.comparePassword(password);
      if (!isPasswordCheck) {
        return next(
          new ErrorHandler(
            404,
            "This email or password is not found in our database."
          )
        );
      }
      dataCaptain.status = "active";
      await dataCaptain.save();
      tokenTosaveIntoCookies(dataCaptain, 202, res);
    }
  } catch (err) {
    return next(new ErrorHandler(400, err));
  }
};

exports.Logout = (req, res, next) => {
  try {
    const option = {
      expires: new Date(Date.now()),
      httpOnly: true,
    };
    return res.status(202).cookie("token", null, option).json({
      success: true,
      message: "Logout succussfully",
    });
  } catch (err) {
    return next(new ErrorHandler(err));
  }
};

exports.LoggedProfileInformetion = async (req, res, next) => {
  try {
    const data = req.data;
    return res.status(200).json({
      success: true,
      data: data,
    });
  } catch (err) {
    return next(new ErrorHandler(400, err));
  }
};

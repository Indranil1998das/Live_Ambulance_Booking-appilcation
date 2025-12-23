const userSchema = require("../models/userModel");
const ErrorHandler = require("../util/errorHandler");
const isStrongPassword = require("validator").isStrongPassword;
const tokenTosaveIntoCookies = require("../util/tokenTosaveIntoCookies");
//Signup user
exports.createUser = async (req, res, next) => {
  try {
    const { fullName, email, password, confirmPassword, phoneNumber } =
      req.body;
    if (!fullName || !email || !password || !confirmPassword) {
      return next(new ErrorHandler(400, "Please fill all require data"));
    }
    if (password !== confirmPassword) {
      return next(
        new ErrorHandler(400, "Password and connfirm password are not match")
      );
    }
    const user = await userSchema.findOne({ email: email });
    if (user) {
      return next(
        new ErrorHandler(
          406,
          "This email id is already present in Our database."
        )
      );
    }
    if (phoneNumber.toString().length !== 10) {
      return next(new ErrorHandler(400, "This Phone is not valid"));
    }
    if (!isStrongPassword(password)) {
      return next(
        new ErrorHandler(
          400,
          "Password must have at least one uppercase letter, one lowercase letter, one number, one special character, and be at least 8 characters long."
        )
      );
    }

    let firstName = fullName.firstName;
    let lastName = fullName.lastName;

    const data = await userSchema.create({
      fullName,
      email,
      password,
      confirmPassword,
      profilePhotoUrl: `https://api.dicebear.com/7.x/initials/svg?seed=${firstName}${lastName}`,
      phoneNumber: phoneNumber,
      loginAt: new Date(Date.now()),
    });
    tokenTosaveIntoCookies(data, 201, res);
  } catch (err) {
    return next(new ErrorHandler(400, err));
  }
};

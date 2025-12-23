const mongoose = require("mongoose");
const validator = require("validator");
const bcrypt = require("bcryptjs");
const JSONwebtoken = require("jsonwebtoken");
const userSchema = new mongoose.Schema({
  fullName: {
    firstName: {
      type: String,
      required: true,
      minlength: [3, "Firstname must be at least 3 characters long."],
    },
    lastName: {
      type: String,
      minlength: [3, "Lastname must be at least 3 characters long."],
    },
  },
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    validator: [validator.isEmail, "Please enter a valid email address."],
  },
  password: {
    type: String,
    required: true,
    select: false,
  },
  role: {
    type: String,
    enum: ["User", "Admin"],
    default: "User",
  },
  phoneNumber: {
    type: Number,
    validator: [validator.isMobilePhone, "Please enter a valid Phone Number."],
    required: true,
  },
  profilePhotoUrl: {
    type: String,
  },
  status: {
    type: String,
    enum: ["active", "inactive"],
    default: "inactive",
  },
  createdAt: { type: Date, default: Date.now },
  loginAt: { type: Date },
});

userSchema.pre("save", async function (next) {
  if (this.isModified("password")) {
    this.password = await bcrypt.hash(this.password, 12);
  }
  next();
});

userSchema.method("comparePassword", async function (password) {
  const ans = bcrypt.compareSync(password, this.password);
  return ans;
});

userSchema.methods.createJsonWebToken = (data) => {
  return JSONwebtoken.sign({ id: data._id }, process.env.SECRET_CODE, {
    expiresIn: process.env.JWT_EXPIRE,
  });
};
module.exports = mongoose.model("user_information", userSchema);

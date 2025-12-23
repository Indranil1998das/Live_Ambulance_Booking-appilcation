const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const JSONwebtoken = require("jsonwebtoken");
const validator = require("validator");

const captainSchema = new mongoose.Schema({
  fullName: {
    firstName: {
      type: String,
      required: true,
      minlength: [3, "Firstname must be at least 3 characters long"],
    },
    lastName: {
      type: String,
      minlength: [3, "Lastname must be at least 3 characters long"],
    },
  },
  email: {
    type: String,
    required: true,
    unique: true,
    validator: [validator.isEmail, "Please enter a valid email address"],
  },
  password: {
    type: String,
    validator: [
      validator.isStrongPassword,
      "Password should contain at least one lowercase letter, one uppercase letter, one number, one special character, and have a minimum length of 8 characters.",
    ],
    required: true,
    select: false,
  },
  profilePhoto: {
    public_id: {
      type: String,
      required: true,
    },
    url: {
      type: String,
      required: true,
    },
  },
  role: String,
  status: {
    type: String,
    enum: ["active", "inactive"],
    default: "inactive",
  },
  booked: {
    type: Boolean,
    enum: [true, false],
    default: false,
  },
  licenseNumber: {
    type: String,
    required: true,
    select: false,
  },
  licensePhoto: [
    {
      public_id: {
        type: String,
        required: true,
      },
      url: {
        type: String,
        required: true,
      },
    },
  ],
  adharCardNumber: {
    type: String,
    required: true,
    select: false,
  },
  adharCardPhoto: [
    {
      public_id: {
        type: String,
        required: true,
      },
      url: {
        type: String,
        required: true,
      },
    },
  ],
  bankAccountNumber: {
    type: Number,
    required: true,
  },
  bankIFSCcode: {
    type: String,
    required: true,
  },
  phoneNumber: {
    type: Number,
    required: true,
  },
  ambulancesInfo: {
    ambulancesType: {
      type: String,
      required: true,
      enum: [
        "Basic Life Support (BLS) Ambulance",
        "Advanced Life Support (ALS) Ambulance",
      ],
    },
    ambulancesVehicleName: {
      type: String,
      required: true,
      minlength: [3, "Name must be at least 3 characters long"],
    },
    ambulancesPhotos: [
      {
        public_id: {
          type: String,
          required: true,
        },
        url: {
          type: String,
          required: true,
        },
      },
    ],
    ambulancesNumberPlate: {
      type: String,
      required: true,
      minlength: [3, "Plate must be at least 3 characters long"],
    },
    facilities: [
      {
        type: String,
        required: true,
      },
    ],
  },
  pricePerKm: {
    type: Number,
  },
  location: {
    lat: {
      type: Number,
    },
    lng: {
      type: Number,
    },
  },
  createdAt: { type: Date, default: Date.now },
});

captainSchema.method("comparePassword", async function (password) {
  const ans = await bcrypt.compareSync(password, this.password);
  return ans;
});

captainSchema.methods.createJsonWebToken = (data) => {
  return JSONwebtoken.sign({ id: data._id }, process.env.SECRET_CODE, {
    expiresIn: process.env.JWT_EXPIRE,
  });
};

module.exports = mongoose.model("captain_information", captainSchema);

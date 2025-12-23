const captainSchema = require("../models/captainModel");
const userSchema = require("../models/userModel");
const financeModel = require("../models/FinanceModel");
const ErrorHandler = require("../util/errorHandler");
const cloudinary = require("cloudinary");
const isStrongPassword = require("validator").isStrongPassword;
const bcrypt = require("bcryptjs");
const requestForCaptainSchema = require("../models/requestForCaptainModel");
const multipleImageUpload = require("../util/mutipleImageUpload");
const {
  getDistanceAndTime,
  getDistanceAndTimeUseingCoors,
  getStateFromCoords,
} = require("../service/mapsService");
exports.sendCaptainInfoForCheck = async (req, res, next) => {
  try {
    const {
      fullName,
      email,
      password,
      confirmPassword,
      profilePhoto,
      licenseNumber,
      licensePhoto,
      adharCardNumber,
      adharCardPhoto,
      ambulancesInfo,
      pricePerKm,
      phoneNumber,
      bankAccountNumber,
      bankIFSCcode,
    } = req.body;
    if (
      !fullName ||
      !email ||
      !password ||
      !confirmPassword ||
      !profilePhoto ||
      !licenseNumber ||
      !licensePhoto ||
      !adharCardNumber ||
      !adharCardPhoto ||
      !ambulancesInfo ||
      !pricePerKm ||
      !bankAccountNumber ||
      !bankIFSCcode
    ) {
      return next(new ErrorHandler(406, "Please fill all require data"));
    }
    const requestcaptain = await requestForCaptainSchema.findOne({
      "captainInfo.email": email,
    });
    const captainInfogetFromdatabase = await captainSchema.findOne({
      email: email,
    });
    const userInfogetFromdatabase = await userSchema.findOne({ email: email });
    if (
      requestcaptain ||
      captainInfogetFromdatabase ||
      userInfogetFromdatabase
    ) {
      return next(
        new ErrorHandler(406, "This email is already present in Our database.")
      );
    }
    if (password !== confirmPassword) {
      return next(
        new ErrorHandler(400, "Password and connfirm password are not match.")
      );
    }
    if (!isStrongPassword(password)) {
      return next(
        new ErrorHandler(
          400,
          "Password must have at least one uppercase letter, one lowercase letter, one number, one special character, and be at least 8 characters long."
        )
      );
    }

    if (adharCardNumber.toString().length != 12) {
      return next(
        new ErrorHandler(406, "Please enter valid Adhar card number.")
      );
    }
    if (phoneNumber.toString().length !== 10) {
      return next(new ErrorHandler(400, "This Phone is not valid"));
    }
    let hashPassword = await bcrypt.hash(password, 12);
    const myCloud = await cloudinary.v2.uploader.upload(profilePhoto, {
      folder: "Profile_Photos",
      width: 150,
      quality: "auto",
      crop: "scale",
    });

    let tempLicensePhoto = await multipleImageUpload(
      licensePhoto,
      "License_Photos"
    );
    let tempAdharCardPhoto = await multipleImageUpload(
      adharCardPhoto,
      "AdharCard_Photos"
    );
    const tempAmbulancePhoto = await multipleImageUpload(
      ambulancesInfo.ambulancesPhotos,
      "Ambulance_Photos"
    );

    ambulancesInfo.ambulancesPhotos = tempAmbulancePhoto;
    const captainInfo = {
      fullName: fullName,
      email: email,
      password: hashPassword,
      profilePhoto: {
        public_id: myCloud.public_id,
        url: myCloud.url,
      },
      role: "Captain",
      licenseNumber: licenseNumber,
      licensePhoto: tempLicensePhoto,
      phoneNumber: phoneNumber,
      adharCardNumber: adharCardNumber,
      adharCardPhoto: tempAdharCardPhoto,
      ambulancesInfo: ambulancesInfo,
      location: {
        lat: null,
        lng: null,
      },
      pricePerKm: pricePerKm,
      bankAccountNumber: bankAccountNumber,
      bankIFSCcode: bankIFSCcode,
    };
    const data = await requestForCaptainSchema.create({
      captainInfo: captainInfo,
    });
    return res.status(202).json({
      success: true,
      data,
      message: "All information send for Checking process",
    });
  } catch (err) {
    return next(new ErrorHandler(400, err));
  }
};

//Create Captain
exports.createCaptainAccount = async (req, res, next) => {
  try {
    const { request_id, captainData } = req.data;
    const data = await captainSchema.create(captainData);
    return res.status(200).json({
      message: "Successfully Update and ceated.",
      data,
      request_id: request_id,
    });
  } catch (err) {
    return next(new ErrorHandler(400, err));
  }
};

// Get Captain in the Radius
exports.getCaptainInRadius = async (req, res, next) => {
  try {
    const { originLtd, originLng, radius, originAddress, destinationAddress } =
      req.query;
    let Platform_charge = 20; // default
    let Taxes = 5; // default
    let state = await getStateFromCoords(originLtd, originLng);
    if (state) {
      const charges = await financeModel.findOne({ state: state });
      Platform_charge = charges.platformCharge;
      Taxes = charges.tex;
    }
    let dataOfDistanceAndTime = await getDistanceAndTime(
      originAddress,
      destinationAddress
    );
    const distance = dataOfDistanceAndTime.distance.value;
    let data = await captainSchema
      .find({
        location: {
          $geoWithin: {
            $centerSphere: [[originLtd, originLng], radius / 6371],
          },
        },
      })
      .select([
        "-licenseNumber",
        "-licensePhoto",
        "-adharCardPhoto",
        "-socketId",
        "-adharCardNumber",
        "-role",
      ]);

    data = data.filter((i) => i.booked == false && i.status == "active");
    const captainsData = [];

    for (const i of data) {
      let price = Math.round(i.pricePerKm * (distance / 1000));
      let other_charge =
        price * (Platform_charge / 100) + price * (Taxes / 100);
      price = price + other_charge;
      let time = await getDistanceAndTimeUseingCoors(
        originLtd,
        originLng,
        i.location.lat,
        i.location.lng
      );
      time = time.duration.text;
      const info = i;
      const newItem = { info, price, distance, time };
      captainsData.push(newItem);
    }
    return res.status(200).json({
      captainsData,
    });
  } catch (err) {
    return next(new ErrorHandler(400, err));
  }
};

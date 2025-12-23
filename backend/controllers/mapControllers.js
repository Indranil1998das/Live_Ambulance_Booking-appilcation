const {
  getAddressCoordinate,
  getDistanceAndTime,
  getSuggestions,
  getAddressFromCoords,
} = require("../service/mapsService");
const fs = require("fs");
const hospitalData = JSON.parse(fs.readFileSync("hospital.json", "utf8"));
const ErrorHandler = require("../util/errorHandler");
exports.getCoordinate = async (req, res, next) => {
  try {
    const { address } = req.query;
    if (address.length < 4) {
      return next(new ErrorHandler(400, "Please Enter Correct Address"));
    }
    const coordinates = await getAddressCoordinate(address);
    return res.status(200).json(coordinates);
  } catch (err) {
    return next(new ErrorHandler(400, err));
  }
};

exports.getDistanceAndTime = async (req, res, next) => {
  try {
    const { originAddress, destinationAddress } = req.query;
    if (originAddress.length < 4 || destinationAddress.length < 4) {
      return next(new ErrorHandler(400, "Please Enter Correct Address"));
    }
    const distanceAndTime = await getDistanceAndTime(
      originAddress,
      destinationAddress
    );
    return res.status(200).json(distanceAndTime);
  } catch (err) {
    return next(new ErrorHandler(400, err));
  }
};

exports.getAddressCoordinate = async (req, res, next) => {
  try {
    const { lat, lng } = req.query;
    const address = await getAddressFromCoords(lat, lng);
    return res.status(200).json({
      address,
    });
  } catch (err) {
    return next(new ErrorHandler(400, err));
  }
};
exports.getSuggestions = async (req, res, next) => {
  try {
    const { input } = req.query;
    const suggestions = await getSuggestions(input);
    res.status(200).json(suggestions);
  } catch (err) {
    return next(new ErrorHandler(400, err));
  }
};

exports.getHostipalSuggestions = async (req, res, next) => {
  const input = req.params.name.toLowerCase();
  let hospitals = hospitalData.filter((h) =>
    h.name.toLowerCase().includes(input)
  );
  hospitals = hospitals.map((h) => h.name + "," + h.address);
  if (hospitals.length !== 0) {
    res.status(200).json({ hospitals });
  } else {
    return next(new ErrorHandler(404, "Hospitals are not found"));
  }
};

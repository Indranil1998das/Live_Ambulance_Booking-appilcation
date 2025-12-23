const bookingModel = require("../models/bookingModel");
const captainModel = require("../models/captainModel");
const { getDistanceAndTime } = require("../service/mapsService");
const ErrorHandler = require("../util/errorHandler");
exports.createbooking = async (req, res, next) => {
  try {
    const userId = req.data._id;
    const userPhoneNumber = req.data.phoneNumber;
    const userName = req.data.fullName;
    const {
      captainId,
      captainName,
      captainPhoneNumber,
      pickup,
      destination,
      pickupCoordinate,
      destinationCoordinate,
      fare,
    } = req.body;
    let data = await bookingModel.find({ user: userId });
    if (data.length !== 0) {
      for await (i of data) {
        if (i.status === "pending" || i.status === "accepted") {
          return next(
            new ErrorHandler(
              406,
              "Already you create a Booking and those Booking in pending stage or Accepted Booking by captain"
            )
          );
        }
      }
    }

    const distanceAndTime = await getDistanceAndTime(pickup, destination);
    data = await bookingModel.create({
      user: userId,
      userName: userName,
      userPhoneNumber: userPhoneNumber,
      selectedCaptain: captainId,
      selectedCaptainPhoneNumber: captainPhoneNumber,
      selectedCaptainName: captainName,
      pickup: pickup,
      pickupCoordinate: pickupCoordinate,
      destination: destination,
      destinationCoordinate: destinationCoordinate,
      fare: fare,
      destinationCoordinate,
      distance: distanceAndTime.distance.value,
    });
    res.status(200).json({
      bookingInfo: data,
    });
  } catch (err) {
    return next(new ErrorHandler(400, err));
  }
};

exports.pendingBookingInfo = async (req, res, next) => {
  try {
    const userId = req.data._id;
    const data = await bookingModel.findOne({
      $and: [{ user: userId }, { status: "pending" }],
    });
    return res.status(200).json({
      data,
    });
  } catch (err) {
    return next(new ErrorHandler(400, err));
  }
};

exports.acceptedBookingInfoForCaptain = async (req, res, next) => {
  try {
    const captainId = req.data._id;
    const data = await bookingModel.findOne({
      selectedCaptain: captainId,
      status: "accepted",
    });

    return res.status(200).json({
      data: data,
    });
  } catch (err) {
    return next(new ErrorHandler(400, err));
  }
};

exports.acceptedBookingInfoForUser = async (req, res, next) => {
  try {
    const userId = req.data._id;
    const data = await bookingModel.findOne({
      user: userId,
      status: "accepted",
    });
    if (data) {
      const captainInfo = await captainModel.findById(data.selectedCaptain);
      return res.status(200).json({
        data: {
          bookingInfo: data,
          captainInfo: captainInfo,
        },
      });
    } else {
      return res.status(200).json({
        data: {
          bookingInfo: null,
          captainInfo: null,
        },
      });
    }
  } catch (err) {
    return next(new ErrorHandler(400, err));
  }
};

exports.allPendingBookingInfo = async (req, res, next) => {
  try {
    const userId = req.data._id;
    const data = await bookingModel.find({
      $and: [{ selectedCaptain: userId }, { status: "pending" }],
    });
    return res.status(200).json({
      data,
    });
  } catch (err) {
    return next(new ErrorHandler(400, err));
  }
};

exports.getBookingInfoForUser = async (req, res, next) => {
  try {
    const userId = req.data._id;
    const data = await bookingModel.find({ user: userId });
    let pendingBooking = [];
    let acceptedBooking = [];
    let completedBooking = [];
    let cancelledBooking = [];

    for await (i of data) {
      if (i.status === "pending") {
        pendingBooking.push(i);
      } else if (i.status === "accepted") {
        acceptedBooking.push(i);
      } else if (i.status === "completed") {
        completedBooking.push(i);
      } else if (i.status === "cancelled") {
        cancelledBooking.push(i);
      }
    }
    return res.status(200).json({
      allBookingInfo: {
        pendingBooking,
        acceptedBooking,
        completedBooking,
        cancelledBooking,
      },
    });
  } catch (err) {
    return next(new ErrorHandler(400, err));
  }
};

exports.getBookingInfoForCaptain = async (req, res, next) => {
  try {
    const captainId = req.data._id;
    let data = await bookingModel.find({ selectedCaptain: captainId });
    let pendingBooking = [];
    let acceptedBooking = [];
    let completedBooking = [];
    let cancelledBooking = [];

    for await (i of data) {
      if (i.status === "pending") {
        pendingBooking.push(i);
      } else if (i.status === "accepted") {
        acceptedBooking.push(i);
      } else if (i.status === "completed") {
        completedBooking.push(i);
      } else if (i.status === "cancelled") {
        cancelledBooking.push(i);
      }
    }
    return res.status(200).json({
      allBookingInfo: {
        pendingBooking,
        acceptedBooking,
        completedBooking,
        cancelledBooking,
      },
    });
  } catch (err) {
    return next(new ErrorHandler(400, err));
  }
};

exports.confirmBookingFromCaptainSide = async (req, res, next) => {
  try {
    const { bookingId } = req.query;
    const captainId = req.data._id;
    let data = await bookingModel.findById(bookingId);
    if (!data) {
      return next(
        new ErrorHandler(404, "Booking Id is not Present In Database")
      );
    }
    if (
      data.status === "cancelled" ||
      data.status === "accepted" ||
      data.selectedCaptain.toString() !== captainId.toString()
    ) {
      return next(new ErrorHandler(406, "This Booking is cancelled by user"));
    }
    data.status = "accepted";
    await data.save();
    return res.status(200).json({
      data,
    });
  } catch (err) {
    return next(new ErrorHandler(400, err));
  }
};

exports.completedBookingFromCaptainSide = async (req, res, next) => {
  try {
    const { bookingId } = req.query;
    const captainId = req.data._id;
    let data = await bookingModel.findById(bookingId);
    if (!data) {
      return next(
        new ErrorHandler(404, "Booking Id is not Present In Database")
      );
    }
    if (
      data.status === "completed" ||
      data.status === "cancelled" ||
      data.selectedCaptain.toString() !== captainId.toString()
    ) {
      return next(
        new ErrorHandler(406, "User cannot change tha status of this Booking.")
      );
    }

    const captainInfo = await captainModel.findById(data.selectedCaptain);
    captainInfo.booked = false;
    data.status = "completed";
    await data.save();
    await captainInfo.save();
    return res.status(200).json({
      data,
    });
  } catch (err) {
    return next(new ErrorHandler(400, err));
  }
};

exports.cancelBookingFromCaptainSide = async (req, res, next) => {
  try {
    const captainId = req.data._id;
    const { bookingId } = req.query;
    let data = await bookingModel.findById(bookingId);
    if (!data) {
      return next(
        new ErrorHandler(404, "Booking Id is not Present In Database")
      );
    }
    if (data.selectedCaptain.toString() !== captainId.toString()) {
      return next(
        new ErrorHandler(406, "this User cannot cancel this Booking")
      );
    }
    if (data.status === "cancelled") {
      return next(new ErrorHandler(406, "This Booking is cancelled by user"));
    }
    data.status = "cancelled";
    data.howCancelledThisBooking = "Captain";
    await data.save();
    return res.status(200).json({
      data,
    });
  } catch (err) {
    return next(new ErrorHandler(400, err));
  }
};

exports.cancelBookingFromUserSide = async (req, res, next) => {
  try {
    const userId = req.data._id;
    const { bookingId } = req.query;
    let data = await bookingModel.findById(bookingId);
    if (!data) {
      return next(
        new ErrorHandler(404, "Booking Id is not Present In Database")
      );
    }
    if (data.user.toString() !== userId.toString()) {
      return next(
        new ErrorHandler(406, "this User cannot cancle this Booking")
      );
    }
    if (data.status === "cancelled") {
      return next(
        new ErrorHandler(406, "This Booking is cancelled by Captain")
      );
    }
    data.status = "cancelled";
    data.howCancelledThisBooking = "User";
    await data.save();
    return res.status(200).json({
      data,
    });
  } catch (err) {
    return next(new ErrorHandler(400, err));
  }
};

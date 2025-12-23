const app = require("./app");
const http = require("http");
const captainModel = require("./models/captainModel");
const userModel = require("./models/userModel");
const bookingModel = require("./models/bookingModel");
const { Server } = require("socket.io");
const socketServer = http.createServer(app);
const io = new Server(socketServer, {
  cors: {
    origin: " http://localhost:5173",
    methods: ["GET", "POST"],
    pingInterval: 25000,
    pingTimeout: 60000,
  },
});

let activeUserInfo = [{ userId: 0, socketId: 0 }];
io.on("connection", (socket) => {
  socket.on("addNewConnection", async (userId, userType) => {
    const findInactiveUserInfo = activeUserInfo.find(
      (i) => i.userId === userId
    );
    if (userType === "User" || userType === "Admin") {
      const UserInfo = await userModel.findById(userId);
      if (UserInfo.status === "active") {
        if (!findInactiveUserInfo) {
          activeUserInfo.push({
            userId: userId,
            socketId: socket.id,
          });
          console.log("User is newconnected:", socket.id, userId);
        } else {
          if (findInactiveUserInfo.socketId !== socket.id) {
            io.to(socket.id).emit("activeCheck", {
              message: "This account is already Active on Other Device.",
            });
          }
        }
        return;
      } else {
        activeUserInfo.push({
          userId: userId,
          socketId: socket.id,
        });
        UserInfo.status = "active";
        await UserInfo.save();
        console.log("User is newconnected:", socket.id, userId);
        return;
      }
    }
    if (userType === "Captain") {
      const CaptainInfo = await captainModel.findById(userId);
      if (CaptainInfo.status === "active") {
        if (findInactiveUserInfo === undefined) {
          activeUserInfo.push({
            userId: userId,
            socketId: socket.id,
          });
          console.log("User is newconnected:", socket.id, userId);
        } else {
          if (findInactiveUserInfo.socketId !== socket.id) {
            io.to(socket.id).emit("activeCheck", {
              message: "This account is already Active on Other Device.",
            });
          }
        }
        return;
      } else {
        activeUserInfo.push({
          userId: userId,
          socketId: socket.id,
        });
        CaptainInfo.status = "active";
        await CaptainInfo.save();
        console.log("User is newconnected:", socket.id, userId);
        return;
      }
    }
  });
  socket.on("tempConnection", () => {
    console.log("dsb");
    console.log(" Tamp Connection:", socket.id);
  });
  socket.on("userSingUpInfoSendToAdmin", (data) => {
    try {
      io.emit("sendingUserSignUpInfo", data);
    } catch (err) {
      console.error("Error To Send User Sign Up data to admin:", err);
    }
  });
  socket.on("requestForCaptainSignUpToAdmin", (data) => {
    try {
      io.emit("requestForCaptainSignUp", data);
    } catch (err) {
      console.error("Error To Send Request data to admin:", err);
    }
  });
  socket.on("captain_updateLocation", async (data) => {
    try {
      let location = data.location;
      const captainInfo = await captainModel.findById(data.userId);
      captainInfo.location = {
        lat: location.lat,
        lng: location.lng,
      };
      await captainInfo.save();
    } catch (err) {
      console.error("Error Update Captain Location: ", err);
    }
  });
  socket.on("booking_requestCaptain", async (data) => {
    try {
      const captainInfo = activeUserInfo.find(
        (i) => i.userId === data.bookingDetails.selectedCaptain
      );
      if (captainInfo) {
        io.to(captainInfo.socketId).emit("booking_newRequest", {
          ...data.bookingDetails,
        });
      }
      io.emit("sendToAdmin", data.bookingDetails);
    } catch (err) {
      console.error("Error Sending Booking Request:", err);
    }
  });
  socket.on("booking_accept", async (data) => {
    try {
      const userInfo = activeUserInfo.find((i) => i.userId === data.user);
      const captainInfo = await captainModel.findByIdAndUpdate(
        data.selectedCaptain,
        { booked: true },
        {
          new: true,
        }
      );
      if (userInfo) {
        io.to(userInfo.socketId).emit("booking_acceptedByCaptain", {
          bookingInfo: data,
          captainInfo: captainInfo,
        });
      }
    } catch (err) {
      console.error("Error Accepting Booking:", err);
    }
  });

  const autoChangeBookingStatus = async () => {
    try {
      const threshold = new Date(Date.now() - 5 * 60 * 1000);
      const pendingBookings = await bookingModel.find({
        status: "pending",
        createdAt: { $lt: threshold },
      });
      for (let booking of pendingBookings) {
        booking.status = "cancelled";
        const userinfo = activeUserInfo.find((i) => i.userId === booking.user);
        if (userinfo) {
          io.to(userinfo.socketId).emit("booking_autoCancel", booking);
        }
        await booking.save();
      }
    } catch (err) {
      console.error("Error is autoChange Booking Status:", err);
    }
  };
  setInterval(() => {
    autoChangeBookingStatus();
  }, 2 * 60 * 1000);

  socket.on("currentLocationSendToUser", (data) => {
    try {
      const location = data.location;
      const user = activeUserInfo.find((i) => i.userId === data.userId);
      if (user) {
        io.to(user.socketId).emit("currentLocationOfCaptain", {
          lat: location.lat,
          lng: location.lng,
        });
      }
    } catch (err) {
      console.error("Error is send the Location to User:", err);
    }
  });

  socket.on("pickUpDone", (data) => {
    try {
      const userId = data.user;
      const user = activeUserInfo.find((i) => i.userId === userId);
      if (user) {
        io.to(user.socketId).emit("pickUpDoneByCaptain", data);
      }
    } catch (err) {
      console.error("Error in Send the Pick up Information to user : ", err);
    }
  });

  socket.on("completBooking", async (data) => {
    try {
      const userInfo = activeUserInfo.find((i) => i.userId === data.user);
      if (userInfo) {
        io.to(userInfo.socketId).emit("completBookingByCaptain", data);
      }
    } catch (err) {
      console.error("Error pickUp :", err);
    }
  });

  socket.on("booking_cancelByUser", async (data) => {
    try {
      const captainInfo = activeUserInfo.find(
        (i) => i.userId === data.selectedCaptain
      );
      const captainInfoFromDataBase = await captainModel.findById(
        data.selectedCaptain
      );
      const bookingInfo = await bookingModel.findById(data._id);
      if (bookingInfo.status === "accepted") {
        captainInfoFromDataBase.booked = false;
        await captainInfoFromDataBase.save();
      }
      if (captainInfo) {
        io.to(captainInfo.socketId).emit("booking_cancelledByUser", data);
      }
    } catch (err) {
      console.error("Error Canceling Booking by User:", err);
    }
  });

  socket.on("booking_cancelByCaptain", async (data) => {
    try {
      const userInfo = activeUserInfo.find((i) => i.userId === data.user);
      if (userInfo) {
        io.to(userInfo.socketId).emit("booking_cancelledByCaptain", data);
      }
    } catch (err) {
      console.error("Error Canceling Booking By Captain: ", err);
    }
  });

  socket.on("user_disconnect", async (userId) => {
    try {
      console.log(userId);
      const data = await userModel.findByIdAndUpdate(userId, {
        status: "inactive",
      });
      await data.save();
    } catch (err) {
      console.error(
        "Error Removeing Socket id And Status in captain Model: ",
        err
      );
    }
  });

  socket.on("captain_disconnect", async (captainId) => {
    try {
      const data = await captainModel.findByIdAndUpdate(captainId, {
        status: "in",
      });
      await data.save();
    } catch (err) {
      console.error(
        "Error Removeing Socket id And Status in captain Model: ",
        err
      );
    }
  });

  socket.on("disconnect", async () => {
    const id = activeUserInfo.find((i) => i.socketId === socket.id);
    if (id) {
      let data = await userModel.findById(id.userId);
      if (data) {
        data.status = "inactive";
        await data.save();
        console.log(`Client disconnected: ${socket.id}`);
        activeUserInfo = activeUserInfo.filter((i) => i.socketId !== socket.id);
        return;
      }
      data = await captainModel.findById(id.userId);
      if (data) {
        data.status = "inactive";
        await data.save();
        console.log(`Client disconnected: ${socket.id}`);
        activeUserInfo = activeUserInfo.filter((i) => i.socketId !== socket.id);
        return;
      }
    }
  });
});

module.exports = { socketServer };

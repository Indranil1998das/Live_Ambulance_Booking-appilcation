import React from "react";
import {
  handlePutLogOutProfileAPI,
  handleErrorResetAndSuccess,
} from "../all_slices/userSlice";
import Swal from "sweetalert2";
import YourInfoSummary from "../components/captainComponents/YourInfoSummary";
import CaptainSidePanel from "../components/captainComponents/CaptainSidePanel";
import BookingPopUpPanel from "../components/captainComponents/BookingPopUpPanel";
import NotificationPanel from "../components/captainComponents/NotificationPanel";
import LiveGoogleMapCaptain from "../components/GoogleMapsComponents/LiveGoogleMapCaptain";
import RideToPickupPanel from "../components/captainComponents/RideToPickupPanel";
import RideToDestinationPanel from "../components/captainComponents/RideToDestinationPanel";
import {
  handleAddSendingInfoNotification,
  handleRemoveBookingInfoIntoBookingDetails,
  handleRemoveSendingInfoIntoNotification,
  cancleBookingCaptain,
  confirmBooking,
  completedBooking,
  getAcceptedBooking,
  getAllPendingBooking,
  handleAddBookingInfoIntoBookingDetails,
  handleRemoveConfirmBookingDetailsAndCpatainDetailes,
} from "../all_slices/bookingSlices";
import { handleCaptainCurrent } from "../all_slices/locationSlices";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import Loader from "../components/Loader";
import { io } from "socket.io-client";
function HomePageForCaptain() {
  const Dispatch = useDispatch();
  const Navigate = useNavigate();
  const [socket, setSocket] = React.useState();
  const {
    statusMessage,
    userInfo,
    errorstatusMessage,
    loadingStatus,
    Success,
  } = useSelector((state) => state.userAllInfo);
  const { bookingDetails, confirmBookingDetails, bookingNotification } =
    useSelector((state) => state.bookingInfo);
  const [isSideMenuOpen, setIsSideMenuOpen] = React.useState(false);
  const [isNotificationPanelOpen, setIsNotificationPanelOpen] =
    React.useState(false);
  const [isBookingPopUpPanelOpen, setIsBookingPopUpPanelOpen] =
    React.useState(false);
  const [isStartRideToPickUp, setIsStartToPickUp] = React.useState(false);
  const [isStartToDestination, setIsStartToDestination] = React.useState(false);
  // All UserEffect -----
  React.useEffect(() => {
    if (errorstatusMessage) {
      Swal.fire({
        icon: "error",
        title: "Oops...",
        iconColor: "red",
        confirmButtonColor: "red",
        text: errorstatusMessage,
      });
      Dispatch(handleErrorResetAndSuccess());
    }
    if (Success) {
      Swal.fire({
        icon: "success",
        iconColor: "red",
        confirmButtonColor: "red",
        text: statusMessage,
      });
      Dispatch(handleErrorResetAndSuccess());
    }
  }, [errorstatusMessage, Success, Dispatch, statusMessage]);
  React.useEffect(() => {
    const newSocket = io(import.meta.env.VITE_BACKEND_SERVER, {
      reconnection: true,
      reconnectionAttempts: Infinity,
      reconnectionDelay: 3000,
      pingInterval: 25000,
      pingTimeout: 60000,
    });
    setSocket(newSocket);
  }, []);
  React.useEffect(() => {
    if (!socket || !userInfo) return;
    socket.emit("addNewConnection", userInfo._id, "Captain");
    return () => {
      socket.close();
    };
  }, [userInfo, socket]);

  React.useEffect(() => {
    if (!socket) return;
    const UpadateLocation = () => {
      if ("geolocation" in navigator) {
        navigator.geolocation.getCurrentPosition((position) => {
          if (userInfo?._id) {
            socket.emit("captain_updateLocation", {
              userId: userInfo._id,
              location: {
                lat: position.coords.latitude,
                lng: position.coords.longitude,
              },
            });
          }
          Dispatch(
            handleCaptainCurrent({
              lat: position.coords.latitude,
              lng: position.coords.longitude,
            })
          );
          if (confirmBookingDetails) {
            socket.emit("currentLocationSendToUser", {
              location: {
                lat: position.coords.latitude,
                lng: position.coords.longitude,
              },
              userId: confirmBookingDetails.user,
            });
          }
        });
      } else {
        Swal.fire({
          icon: "error",
          title: "Location Error",
          text: "Failed to get location. Ensure location services are enabled.",
          confirmButtonColor: "red",
        });
      }
    };
    UpadateLocation();
    const interval = setInterval(() => {
      UpadateLocation();
    }, 30000);
    return () => {
      clearInterval(interval);
    };
  }, [socket, confirmBookingDetails]);
  React.useEffect(() => {
    Dispatch(getAllPendingBooking());
    Dispatch(getAcceptedBooking());
  }, []);

  React.useEffect(() => {
    if (bookingNotification.length > 1) {
      setIsNotificationPanelOpen(true);
    } else if (bookingNotification.length === 1) {
      Dispatch(handleAddBookingInfoIntoBookingDetails(bookingNotification[0]));
    } else {
      setIsNotificationPanelOpen(false);
    }
  }, [bookingNotification]);
  React.useEffect(() => {
    if (!socket) return;
    const handleNewBookingRequest = (data) => {
      Dispatch(handleAddSendingInfoNotification(data));
    };
    const handleRemoveNotificationOrBookingDetails = (data) => {
      Swal.fire({
        icon: "info",
        title: "Oops...",
        iconColor: "red",
        confirmButtonColor: "red",
        text: "Booking request has cancel",
      });
      Dispatch(handleRemoveConfirmBookingDetailsAndCpatainDetailes());
      Dispatch(handleRemoveBookingInfoIntoBookingDetails(data));
      Dispatch(handleRemoveSendingInfoIntoNotification(data));
    };
    socket.on("booking_newRequest", handleNewBookingRequest);
    socket.on(
      "booking_cancelledByUser",
      handleRemoveNotificationOrBookingDetails
    );
    return () => {
      socket.off("booking_newRequest", handleNewBookingRequest);
      socket.off(
        "booking_cancelledByUser",
        handleRemoveNotificationOrBookingDetails
      );
    };
  }, [socket, bookingDetails]);
  React.useEffect(() => {
    const handleActiveStatusCheck = (data) => {
      Swal.fire({
        icon: "info",
        title: "Oops...",
        confirmButtonColor: "red",
        text: data.message,
      });
      Navigate("/");
    };
    socket?.on("activeCheck", handleActiveStatusCheck);
    return () => {
      socket?.off("activeCheck", handleActiveStatusCheck);
    };
  }, [socket]);

  React.useEffect(() => {
    if (bookingDetails) {
      setIsBookingPopUpPanelOpen(true);
    } else {
      setIsBookingPopUpPanelOpen(false);
    }
  }, [bookingDetails]);
  React.useEffect(() => {
    if (confirmBookingDetails) {
      setIsStartToPickUp(true);
      setIsNotificationPanelOpen(false);
    } else {
      setIsStartToDestination(false);
      setIsStartToPickUp(false);
    }
  }, [confirmBookingDetails]);

  // All Handler --------
  const toggleSideMenu = React.useCallback(() => {
    setIsSideMenuOpen(!isSideMenuOpen);
  }, [isSideMenuOpen]);
  const toggleNotification = React.useCallback(() => {
    setIsNotificationPanelOpen(!isNotificationPanelOpen);
  }, [isNotificationPanelOpen]);
  const handleLogout = React.useCallback(() => {
    Dispatch(handlePutLogOutProfileAPI());
  }, [isSideMenuOpen]);
  const handleCancelThisBooking = React.useCallback(() => {
    if (bookingDetails !== null) {
      Dispatch(cancleBookingCaptain(bookingDetails._id));
      socket?.emit("booking_cancelByCaptain", bookingDetails);
      Dispatch(handleRemoveSendingInfoIntoNotification(bookingDetails));
    }
  }, [isBookingPopUpPanelOpen]);
  const handleAcceptThisBooking = React.useCallback(() => {
    if (bookingDetails !== null) {
      Dispatch(confirmBooking(bookingDetails._id));
      socket?.emit("booking_accept", bookingDetails);
      Dispatch(handleRemoveSendingInfoIntoNotification(bookingDetails));
    }
  }, [isBookingPopUpPanelOpen]);
  const handlePickUpComplet = React.useCallback(() => {
    setIsStartToPickUp(false);
    setIsStartToDestination(true);
    socket?.emit("pickUpDone", confirmBookingDetails);
  }, [isStartRideToPickUp]);
  const handleBookingComplet = React.useCallback(() => {
    Dispatch(completedBooking(confirmBookingDetails._id));
    socket?.emit("completBooking", confirmBookingDetails);
    // if (
    //   userInfo.location.lat ===
    //     confirmBookingDetails.destinationCoordinate.lat &&
    //   userInfo.location.lat === confirmBookingDetails.destinationCoordinate.lng
    // ) {
    //   Dispatch(completedBooking(confirmBooking._id));
    // } else {
    //   console.log("you cannot do that");
    // }
  }, [isStartToDestination]);
  const handleShowtheBookingInfo = React.useCallback(
    (data) => {
      Dispatch(handleAddBookingInfoIntoBookingDetails(data));
      setIsNotificationPanelOpen(false);
    },
    [isNotificationPanelOpen]
  );
  return (
    <>
      {loadingStatus ? (
        <Loader />
      ) : (
        <div className=" w-full h-full  background-image ">
          <div className=" w-full h-full bg-white/40 backdrop-blur-lg overflow-hidden">
            <LiveGoogleMapCaptain />
            <CaptainSidePanel
              isSideMenuOpen={isSideMenuOpen}
              isNotificationPanelOpen={isNotificationPanelOpen}
              toggleNotification={toggleNotification}
              toggleSideMenu={toggleSideMenu}
              handleLogout={handleLogout}
            />
            <YourInfoSummary />
            <NotificationPanel
              isNotificationPanelOpen={isNotificationPanelOpen}
              toggleNotification={toggleNotification}
              handleShowtheBookingInfo={handleShowtheBookingInfo}
            />
            <BookingPopUpPanel
              isNotificationPanelOpen={isNotificationPanelOpen}
              isBookingPopUpPanelOpen={isBookingPopUpPanelOpen}
              handleCancelThisBooking={handleCancelThisBooking}
              handleAcceptThisBooking={handleAcceptThisBooking}
            />
            <RideToPickupPanel
              isStartRideToPickUp={isStartRideToPickUp}
              handlePickUpComplet={handlePickUpComplet}
            />
            <RideToDestinationPanel
              isStartToDestination={isStartToDestination}
              handleBookingComplet={handleBookingComplet}
            />
          </div>
        </div>
      )}
    </>
  );
}

export default HomePageForCaptain;

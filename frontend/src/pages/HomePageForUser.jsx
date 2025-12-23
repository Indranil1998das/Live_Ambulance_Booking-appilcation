import React from "react";
import Swal from "sweetalert2";
import {
  handlePutLogOutProfileAPI,
  handleErrorResetAndSuccess,
} from "../all_slices/userSlice";
import {
  handleResetOriginAddressAndCoordinate,
  handleResetDestinationAddressAndCoordinate,
  handleCaptainCurrent,
} from "../all_slices/locationSlices";
import {
  getPendingBooking,
  handleRemoveBookingInfoIntoBookingDetails,
  getAcceptedBookingForUser,
  handleAddConfirmBookingDetailsAndCpatainDetailes,
  cancelBookingUser,
  handleErrorResetAndSuccress,
  handleRemoveConfirmBookingDetailsAndCpatainDetailes,
} from "../all_slices/bookingSlices";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { io } from "socket.io-client";
import Loader from "../components/Loader";
import UserSidePanel from "../components/userComponents/UserSidePanel";
import DestinationType from "../components/userComponents/DestinationType";
import LiveLocationCapture from "../components/userComponents/LiveLocationCapture";
import SearchManualLocation from "../components/userComponents/SearchManualLocation";
import AvailableCaptains from "../components/userComponents/AvailableCaptains";
import CaptainInfoWithBooking from "../components/userComponents/CaptainInfoWithBooking";
import CaptainBookingConfirmation from "../components/userComponents/CaptainBookingConfirmation";
import LiveGoogleMapUser from "../components/GoogleMapsComponents/LiveGoogleMapUser";
import ConfirmRideAndLocationPanel from "../components/userComponents/ConfirmRideAndLocationPanel";
import BookingCompletPanel from "../components/userComponents/BookingCompletPanel";
function HomePageForUser() {
  const Dispatch = useDispatch();
  const Navigate = useNavigate();
  const [socket, setSocket] = React.useState(null);
  const {
    loadingStatus,
    Success,
    userInfo,
    errorstatusMessage,
    statusMessage,
  } = useSelector((state) => state.userAllInfo);

  // userState
  const {
    bookingDetails,
    statusMessageBooking,
    captainDeteils,
    confirmBookingDetails,
  } = useSelector((state) => state.bookingInfo);

  const [isDestinationPanelOpen, setIsDestinationPanelOpen] =
    React.useState(true);
  const [destination, setDestination] = React.useState("");
  const [isAutoLocationGetPanelOpen, setIsAutoLocationGetPanelOpen] =
    React.useState(false);
  const [isManualLocationPanelOpen, setIsManualLocationPanelOpen] =
    React.useState(false);
  const [isSearchResultPanelOpen, setIsSearchResultPanelOpen] =
    React.useState(false);
  const [isSideMenuOpen, setIsSideMenuOpen] = React.useState(false);
  const [isSuggestionOpen, setIsSuggestionOpen] = React.useState(false);
  const [isSuggestionOpenHospital, setIsSuggestionOpenHospital] =
    React.useState(false);
  const [isBookingPanelOpen, setIsBookingPanelOpen] = React.useState(false);
  const [isCaptainConfirmBookPanelOpen, setIsCaptainConfirmBookPanelOpen] =
    React.useState(false);
  const [isConfrimPanelOpen, setIsConfrimPanelOpen] = React.useState(false);
  const [isPickUpDone, setIsPickUpDone] = React.useState(false);
  const [isCompletYourbooking, setIsCompletYourbooking] = React.useState(false);

  //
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
    Dispatch(getPendingBooking());
    Dispatch(getAcceptedBookingForUser());
  }, []);

  React.useEffect(() => {
    if (errorstatusMessage) {
      Swal.fire({
        icon: "error",
        title: "Oops...",
        confirmButtonColor: "red",
        text: errorstatusMessage,
      });
    }
    if (Success) {
      Swal.fire({
        icon: "success",
        iconColor: "red",
        confirmButtonColor: "red",
        text: statusMessage,
      });
    }
    Dispatch(handleErrorResetAndSuccess());
  }, [errorstatusMessage, Success, Dispatch, statusMessage]);

  React.useEffect(() => {
    if (!socket || !userInfo) return;
    socket.emit("addNewConnection", userInfo._id, "User");
    return () => {
      socket.close();
    };
  }, [userInfo, socket]);
  //handlers
  const handleSetDestination = (data) => {
    setDestination(data);
    setIsDestinationPanelOpen(false);
    setIsAutoLocationGetPanelOpen(true);
  };
  const handleManualLoactionPanelOpen = React.useCallback(() => {
    Dispatch(handleResetOriginAddressAndCoordinate());
    Dispatch(handleResetDestinationAddressAndCoordinate());
    setIsAutoLocationGetPanelOpen(false);
    setIsManualLocationPanelOpen(true);
  }, [isManualLocationPanelOpen]);

  const handleLogout = React.useCallback(() => {
    Dispatch(handlePutLogOutProfileAPI());
  }, [isSideMenuOpen]);

  const handleSearchResultPanelOpen = React.useCallback(() => {
    setIsSearchResultPanelOpen(true);
  }, [isSearchResultPanelOpen]);

  const handleSearchResultPanelClose = React.useCallback(() => {
    setIsSearchResultPanelOpen(false);
  }, [isSearchResultPanelOpen]);

  const toggleSideMenu = React.useCallback(() => {
    setIsSideMenuOpen(!isSideMenuOpen);
  }, [isSideMenuOpen]);

  const toggleBookingPanel = React.useCallback(() => {
    setIsBookingPanelOpen(!isBookingPanelOpen);
  }, [isBookingPanelOpen]);

  const toggleCancelBooking = React.useCallback(() => {
    if (!socket) return;
    if (bookingDetails) {
      Dispatch(cancelBookingUser(bookingDetails._id));
      socket.emit("booking_cancelByUser", bookingDetails);
    }
    if (confirmBookingDetails) {
      Dispatch(cancelBookingUser(confirmBookingDetails._id));
      socket.emit("booking_cancelByUser", confirmBookingDetails);
      Dispatch(handleRemoveConfirmBookingDetailsAndCpatainDetailes());
    }
  }, [isCaptainConfirmBookPanelOpen, isConfrimPanelOpen]);

  const handleCompletBookingPanelClose = React.useCallback(() => {
    setIsCompletYourbooking(false);
    Dispatch(handleRemoveConfirmBookingDetailsAndCpatainDetailes());
  }, [isCompletYourbooking]);

  React.useEffect(() => {
    if (!socket) return;
    const handleSetCaptainCurrentLocation = (data) => {
      Dispatch(handleCaptainCurrent(data));
    };
    const handleAcceptBooking = (data) => {
      Swal.fire({
        icon: "success",
        iconColor: "red",
        confirmButtonColor: "red",
        text: " Accept Your Booking....",
      });
      Dispatch(handleAddConfirmBookingDetailsAndCpatainDetailes(data));
      setIsBookingPanelOpen(false);
      setIsSearchResultPanelOpen(false);
    };
    const handleautoCancelled = (data) => {
      Swal.fire({
        icon: "info",
        title: "Oops...",
        iconColor: "red",
        confirmButtonColor: "red",
        text: "Booking request has cancel",
      });
      socket?.emit("booking_cancelByUser", data);
      Dispatch(handleRemoveBookingInfoIntoBookingDetails(data));
    };
    const handelCancelByCaptain = (data) => {
      Swal.fire({
        icon: "info",
        title: "Oops...",
        iconColor: "red",
        confirmButtonColor: "red",
        text: "Booking request has cancel",
      });
      Dispatch(handleRemoveBookingInfoIntoBookingDetails(data));
    };
    const handleCompletBooking = (data) => {
      setIsPickUpDone(false);
      setIsCompletYourbooking(true);
    };
    const handlePickUpComplet = (data) => {
      setIsPickUpDone(true);
    };
    socket.on("currentLocationOfCaptain", handleSetCaptainCurrentLocation);
    socket.on("booking_acceptedByCaptain", handleAcceptBooking);
    socket.on("booking_autoCancel", handleautoCancelled);
    socket.on("booking_cancelledByCaptain", handelCancelByCaptain);
    socket.on("completBookingByCaptain", handleCompletBooking);
    socket.on("pickUpDoneByCaptain", handlePickUpComplet);
    return () => {
      socket.off("currentLocationOfCaptain", handleSetCaptainCurrentLocation);
      socket.off("booking_acceptedByCaptain", handleAcceptBooking);
      socket.off("booking_autoCancel", handleautoCancelled);
      socket.off("booking_cancelledByCaptain", handelCancelByCaptain);
      socket.off("completBookingByCaptain", handleCompletBooking);
      socket.on("pickUpDoneByCaptain", handlePickUpComplet);
    };
  }, [socket]);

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
    if (!socket) return;
    if (statusMessageBooking === "Successfully create Booking") {
      socket.emit("booking_requestCaptain", {
        bookingDetails,
      });
      Dispatch(handleErrorResetAndSuccress());
    }
  }, [statusMessageBooking]);
  React.useEffect(() => {
    if (bookingDetails !== null) {
      setIsCaptainConfirmBookPanelOpen(true);
    } else {
      setIsCaptainConfirmBookPanelOpen(false);
    }
  }, [bookingDetails]);
  React.useEffect(() => {
    if (!confirmBookingDetails && !captainDeteils) {
      setIsConfrimPanelOpen(false);
      return;
    }
    setIsConfrimPanelOpen(true);
  }, [confirmBookingDetails, captainDeteils]);
  return (
    <>
      {loadingStatus ? (
        <Loader />
      ) : (
        <div className="w-screen h-screen overflow-hidden background-image ">
          <div className="w-full h-full  bg-white/40 backdrop-blur-lg">
            <div className="w-full">
              <UserSidePanel
                isSearchResultPanelOpen={isSearchResultPanelOpen}
                isSideMenuOpen={isSideMenuOpen}
                handleSearchResultPanelClose={handleSearchResultPanelClose}
                toggleSideMenu={toggleSideMenu}
                handleLogout={handleLogout}
                isBookingPanelOpen={isBookingPanelOpen}
                isCaptainConfirmBookPanelOpen={isCaptainConfirmBookPanelOpen}
                userInfo={userInfo}
              />
              <DestinationType
                isDestinationPanelOpen={isDestinationPanelOpen}
                handleSetDestination={handleSetDestination}
              />
              <LiveLocationCapture
                setIsAutoLocationGetPanelOpen={setIsAutoLocationGetPanelOpen}
                isAutoLocationGetPanelOpen={isAutoLocationGetPanelOpen}
                handleManualLoactionPanelOpen={handleManualLoactionPanelOpen}
                setIsManualLocationPanelOpen={setIsManualLocationPanelOpen}
              />
              <LiveGoogleMapUser
                isManualLocationPanelOpen={isManualLocationPanelOpen}
                isSearchResultPanelOpen={isSearchResultPanelOpen}
              />
              <SearchManualLocation
                destination={destination}
                isSuggestionOpen={isSuggestionOpen}
                isManualLocationPanelOpen={isManualLocationPanelOpen}
                setIsSuggestionOpen={setIsSuggestionOpen}
                handleSearchResultPanelOpen={handleSearchResultPanelOpen}
                isSearchResultPanelOpen={isSearchResultPanelOpen}
                isSuggestionOpenHospital={isSuggestionOpenHospital}
                setIsSuggestionOpenHospital={setIsSuggestionOpenHospital}
              />
              <AvailableCaptains
                isSearchResultPanelOpen={isSearchResultPanelOpen}
                isBookingPanelOpen={isBookingPanelOpen}
                toggleBookingPanel={toggleBookingPanel}
              />
              <CaptainInfoWithBooking
                isBookingPanelOpen={isBookingPanelOpen}
                toggleBookingPanel={toggleBookingPanel}
                isCaptainConfirmBookPanelOpen={isCaptainConfirmBookPanelOpen}
              />
              <CaptainBookingConfirmation
                isCaptainConfirmBookPanelOpen={isCaptainConfirmBookPanelOpen}
                toggleCancelBooking={toggleCancelBooking}
              />
              <ConfirmRideAndLocationPanel
                isConfrimPanelOpen={isConfrimPanelOpen}
                toggleCancelBooking={toggleCancelBooking}
                isPickUpDone={isPickUpDone}
                destination={destination}
              />
              <BookingCompletPanel
                isCompletYourbooking={isCompletYourbooking}
                handleCompletBookingPanelClose={handleCompletBookingPanelClose}
              />
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default HomePageForUser;

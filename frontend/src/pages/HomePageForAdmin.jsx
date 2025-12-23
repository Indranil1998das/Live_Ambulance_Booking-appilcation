import React from "react";
import Swal from "sweetalert2";
import { FiLogOut } from "react-icons/fi";
import { MdOutlineCurrencyRupee } from "react-icons/md";
import { GoDotFill } from "react-icons/go";
import Information from "../components/AdminComponents/Information";
import AdminSideMenu from "../components/AdminComponents/AdminSideMenu";
import { useDispatch, useSelector } from "react-redux";
import Loader from "../components/Loader";
import { io } from "socket.io-client";
import {
  getAllCaptainsInfo,
  getAllUsersInfo,
  getAllRequests,
  getLast24HoursBooking,
  getAllBookingInfo,
  handleToaddNewBookingInfo,
  handleToCheckTodayBookingStateAndUpdate,
  handleToaddNewUserInfo,
  handleToAddRequest,
} from "../all_slices/adminSlices";
import {
  handlePutLogOutProfileAPI,
  handleErrorResetAndSuccess,
} from "../all_slices/userSlice";
function HomePageForAdmin() {
  const Dispatch = useDispatch();
  const {
    loadingStatus,
    allUsersDetails,
    allCaptainsDetails,
    todayBookingDetails,
    allRequestDetails,
  } = useSelector((state) => state.admin);
  const { Success, userInfo, errorstatusMessage, statusMessage } = useSelector(
    (state) => state.userAllInfo
  );
  const [socket, setSocket] = React.useState();
  const [isrightSideMenu, setIsRightSideMenu] = React.useState(false);
  const handleRightSideMenu = React.useCallback(() => {
    setIsRightSideMenu(!isrightSideMenu);
  }, [isrightSideMenu]);
  const [isBookingInfo, setIsBookingInfo] = React.useState(false);
  const [isCaptainsInfo, setIsCaptainsInfo] = React.useState(false);
  const [isUsersInfo, setIsUsersInfo] = React.useState(false);
  const [isRequest, setIsRequest] = React.useState(false);
  const [isMyAccount, setIsMyAccount] = React.useState(false);
  const [isNewRequestGet, setIsNewRequestGet] = React.useState(false);
  const [isAllChargesUpdate, setIsAllChargesUpdate] = React.useState(false);
  const handleInfoOpen = React.useCallback(
    (e) => {
      if (e.target.id === "booking_info") {
        setIsBookingInfo(true);
      } else if (e.target.id === "captains_info") {
        setIsCaptainsInfo(true);
      } else if (e.target.id === "users_info") {
        setIsUsersInfo(true);
      } else if (e.target.id === "request_captain") {
        setIsRequest(true);

        // } else if (e.target.id === "my_account") {
        //   setIsMyAccount(true);
      } else if (e.target.id === "charges_update") {
        setIsAllChargesUpdate(true);
      }
      setIsRightSideMenu(false);
    },
    [isBookingInfo]
  );
  const handleCloseInfo = React.useCallback(() => {
    setIsBookingInfo(false);
    setIsCaptainsInfo(false);
    setIsUsersInfo(false);
    setIsRequest(false);
    // setIsMyAccount(false);
    setIsAllChargesUpdate(false);
  }, [isBookingInfo, isCaptainsInfo, isUsersInfo, isRequest, isMyAccount]);

  const handleLogout = () => {
    Dispatch(handlePutLogOutProfileAPI());
  };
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
    const handleReset = () => {
      Dispatch(handleToCheckTodayBookingStateAndUpdate());
    };
    const interval = setInterval(() => {
      handleReset();
    }, [300000]);
    return () => {
      clearInterval(interval);
    };
  }, []);

  React.useEffect(() => {
    if (!socket || !userInfo) return;
    socket.emit("addNewConnection", userInfo._id, "Admin");
    return () => {
      socket.close();
    };
  }, [userInfo, socket]);
  React.useEffect(() => {
    if (!socket) return;
    const handleRecentBookingInfo = (data) => {
      Dispatch(handleToaddNewBookingInfo(data));
    };
    const handleRecentUserInfo = (data) => {
      Dispatch(handleToaddNewUserInfo(data));
    };
    const handleRecentRequestForCaptain = (data) => {
      console.log(data);

      Dispatch(handleToAddRequest(data));
    };
    socket.on("sendToAdmin", handleRecentBookingInfo);
    socket.on("sendingUserSignUpInfo", handleRecentUserInfo);
    socket.on("requestForCaptainSignUp", handleRecentRequestForCaptain);
    return () => {
      socket.off("sendToAdmin", handleRecentBookingInfo);
      socket.off("sendingUserSignUpInfo", handleRecentUserInfo);
      socket.off("requestForCaptainSignUp", handleRecentRequestForCaptain);
    };
  }, [socket]);

  React.useEffect(() => {
    Dispatch(getAllBookingInfo());
    Dispatch(getAllCaptainsInfo());
    Dispatch(getAllRequests());
    Dispatch(getAllUsersInfo());
    Dispatch(getLast24HoursBooking());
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
    if (allRequestDetails.length !== 0) {
      setIsNewRequestGet(true);
    } else {
      setIsNewRequestGet(false);
    }
  }, [allRequestDetails]);
  return (
    <>
      {loadingStatus ? (
        <Loader />
      ) : (
        <div className=" w-screen h-screen background-image">
          <div className=" animation w-full h-full bg-white/40 backdrop-blur-lg overflow-hidden">
            <div className="w-full flex p-4 items-center justify-between  ">
              <img
                src="/LOGO.png"
                className="w-[8vmin] lg:w-[6vmin] "
                alt="logo.png"
              />
              <FiLogOut
                className=" text-3xl  cursor-pointer "
                onClick={handleLogout}
              />
            </div>
            <div className=" w-full h-[70%] flex">
              <div className="   w-full flex flex-col items-center  justify-center font-secondary">
                <div className="  flex flex-wrap  items-center justify-center gap-6 ">
                  <div className=" font-semibold  w-[30vmin] h-[30vmin] bg-red-100/70 flex  flex-col items-center justify-center rounded-lg ">
                    <h2 className="font-semibold flex  flex-col items-center justify-center">
                      Total Booking <span> in 24 Hours</span>
                    </h2>
                    <p className=" font-thin text-5xl">
                      {todayBookingDetails.length}
                    </p>
                  </div>
                  <div className=" font-semibold w-[30vmin] h-[30vmin] bg-red-100/70 flex flex-col items-center justify-center rounded-lg ">
                    <h2 className="font-semibold">Total Captains</h2>
                    <p className=" font-thin text-5xl">
                      {allCaptainsDetails.length}
                    </p>
                  </div>
                  <div className=" font-semibold  w-[30vmin] h-[30vmin] bg-red-100/70 flex  flex-col items-center justify-center rounded-lg ">
                    <h2 className="font-semibold">Total Users</h2>
                    <p className=" font-thin text-5xl">
                      {allUsersDetails.length}
                    </p>
                  </div>
                </div>
                <div className=" w-full font-secondary flex   items-center justify-center  p-7 bg-white/90 rounded-2xl m-2">
                  <div className=" flex items-center gap-1">
                    <h2 className=" font-bold text-3xl flex items-center">
                      <GoDotFill />
                      Total Earning in 24 Hours:
                    </h2>
                    <span className=" font-light text-3xl flex items-center">
                      <MdOutlineCurrencyRupee />
                      1000
                    </span>
                  </div>
                </div>
              </div>
            </div>
            <AdminSideMenu
              handleInfoOpen={handleInfoOpen}
              handleRightSideMenu={handleRightSideMenu}
              isrightSideMenu={isrightSideMenu}
              isNewRequestGet={isNewRequestGet}
            />
            <Information
              isBookingInfo={isBookingInfo}
              isCaptainsInfo={isCaptainsInfo}
              isUsersInfo={isUsersInfo}
              isRequest={isRequest}
              // isMyAccount={isMyAccount}
              isAllChargesUpdate={isAllChargesUpdate}
              handleCloseInfo={handleCloseInfo}
            />
          </div>
        </div>
      )}
    </>
  );
}

export default HomePageForAdmin;

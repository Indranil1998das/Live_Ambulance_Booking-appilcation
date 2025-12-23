import React from "react";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { handleErrorResetAndSuccess } from "../all_slices/userSlice";
import Swal from "sweetalert2";
function WelcomePage() {
  const Dispatch = useDispatch();
  const Navigate = useNavigate();
  const { userInfo, authStatus, statusMessage, errorstatusMessage, Success } =
    useSelector((state) => state.userAllInfo);
  const handleRedirect = () => {
    if (authStatus && userInfo.role === "User") {
      Navigate("/home");
    } else if (authStatus && userInfo.role === "Captain") {
      Navigate("/captain/home");
    } else if (authStatus && userInfo.role === "Admin") {
      Navigate("/admin/home");
    } else {
      Navigate("/login");
    }
  };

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

  return (
    <>
      <div className="h-full w-full background-image">
        <div className=" h-full w-full flex flex-col items-center justify-center bg-white/40 backdrop-blur-lg ">
          <div>
            <h1 className="font-extrabold font-primary text-center text-lg  title-color sm:text-xl md:text-3xl ">
              ---ABS---
            </h1>
            <label className=" font-semibold text-center p-3 text-lg text-black  title-color ">
              Ambulance Booking Service
            </label>
          </div>
          <div className="flex flex-col justify-evenly items-center sm:flex-row">
            <img
              src="LOGO.png"
              alt="logo"
              className=" p-2 w-[50vmin] logoStyle"
            />
            <div className="flex flex-wrap items-center justify-center bg-white/55 rounded-3xl p-2 ">
              <label className=" text-black font-bold  text-center font-secondary pb-1 sm:text-lg md:text-2xl lg:text-3xl">
                Get Continue With Our Service
              </label>
              <button
                className="p-2 text-white w-[70%] font-semibold  font-tertiary cursor-pointer rounded-xl  button-color sm:text-lg hover:text-xl duration-500"
                onClick={handleRedirect}
              >
                Continue
              </button>
            </div>
          </div>
          <div className=" w-[60%]  flex flex-col mt-1 items-center justify-center ">
            <p className=" font-light font-secondary">Created by </p>
            <span className=" font-light font-secondary">
              Indarnil das@2025
            </span>
          </div>
        </div>
      </div>
    </>
  );
}

export default WelcomePage;

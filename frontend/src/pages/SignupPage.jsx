import React from "react";
import { AiOutlineMail } from "react-icons/ai";
import { useNavigate } from "react-router-dom";
import { MdDriveFileRenameOutline } from "react-icons/md";
import { MdOutlinePassword } from "react-icons/md";
import { FiEye } from "react-icons/fi";
import { FiEyeOff } from "react-icons/fi";
import { MdOutlinePhoneEnabled } from "react-icons/md";
import { useDispatch, useSelector } from "react-redux";
import Swal from "sweetalert2";
import { LuUpload } from "react-icons/lu";
import { io } from "socket.io-client";
import {
  handlePostSignUpAPI,
  handleErrorResetAndSuccess,
} from "../all_slices/userSlice";
import Loader from "../components/Loader";
function SignupPage() {
  const Navigate = useNavigate();
  const Dispatch = useDispatch();
  const {
    loadingStatus,
    Success,
    authStatus,
    userInfo,
    errorstatusMessage,
    statusMessage,
  } = useSelector((state) => state.userAllInfo);
  const [socket, setSocket] = React.useState();
  const [hiddenPassword, setHiddenPassword] = React.useState(false);
  const [hiddenConfirmPassword, setHiddenConfirmPassword] =
    React.useState(false);

  const [formData, setFormData] = React.useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    confirmPassword: "",
    phoneNumber: "",
    profilePhoto: "",
  });
  const handleHiddenPassword = () => {
    setHiddenPassword(!hiddenPassword);
  };
  const handleHiddenConfirmPassword = () => {
    setHiddenConfirmPassword(!hiddenConfirmPassword);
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
    if (!socket) return;
    socket.emit("tempConnection");
    return () => {
      socket.close();
    };
  }, [socket]);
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
    if (Success && authStatus) {
      Swal.fire({
        icon: "success",
        iconColor: "red",
        confirmButtonColor: "red",
        text: statusMessage,
      });
      socket?.emit("userSingUpInfoSendToAdmin", userInfo);
      Dispatch(handleErrorResetAndSuccess());
    }
    if (authStatus) {
      if (userInfo.role === "User") {
        Navigate("/home");
      }
      if (userInfo.role === "Captain") {
        Navigate("/captain/home");
      }
      if (userInfo.role === "Admin") {
        Navigate("/admin/home");
      }
    }
  }, [errorstatusMessage, Success, authStatus]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSignUpSubmit = (e) => {
    e.preventDefault();
    console.log(formData);
    Dispatch(handlePostSignUpAPI(formData));
  };
  return (
    <>
      {loadingStatus ? (
        <Loader />
      ) : (
        <div className=" h-full w-full background-image">
          <div className="p-2 bg-white/40 backdrop-blur-lg  h-full w-full flex flex-col items-center justify-evenly overflow-x-auto hiddenScrollber  text-black ">
            <div className="flex flex-col items-center justify-center m-3">
              <img
                src="LOGO.png"
                className="w-[20vmin]  logoStyle"
                alt="logo.png"
              />
              <h1 className="title-color font-primary  font-bold mt-2 text-center text-sm  sm:text-lg md:text-xl ">
                ---ABS---
              </h1>
            </div>
            <div className="w-full mb-3">
              <h2 className="text-base  font-secondary font-bold md:text-xl text-center">
                Register Of User Information
              </h2>
            </div>
            <div className="w-full h-full flex flex-col justify-between px-2 pb-3">
              <div className="h-full sm:h-fit ">
                <form
                  className="flex flex-col justify-between h-full"
                  onSubmit={handleSignUpSubmit}
                >
                  <div>
                    <div className="flex items-center mb-2">
                      <MdDriveFileRenameOutline className="text-base" />
                      <label className="text-base flex items-center font-semibold font-secondary px-2 ">
                        Name
                      </label>
                    </div>
                    <div className="w-full flex items-center  justify-between mb-2">
                      <input
                        required
                        name="firstName"
                        type="text"
                        placeholder="firstName"
                        onChange={handleInputChange}
                        autoFocus
                        className="w-[60%]   py-2 px-3 font-secondary rounded-lg text-base bg-gray-100 focus:outline-none focus:ring-2 focus:ring-red-500 transition-all duration-300"
                      />
                      <input
                        type="text"
                        name="lastName"
                        placeholder="lastName"
                        className="  w-[30%] py-2 px-3 font-secondary rounded-lg text-base bg-gray-100 focus:outline-none focus:ring-2 focus:ring-red-500 transition-all duration-300  "
                        onChange={handleInputChange}
                      />
                    </div>
                    <div className="flex items-center mb-2">
                      <AiOutlineMail className="text-base " />
                      <label className="text-base font-secondary flex items-center font-semibold px-2">
                        Email Id
                      </label>
                    </div>
                    <input
                      required
                      name="email"
                      type="email"
                      placeholder="email@example.com"
                      onChange={handleInputChange}
                      className="  w-full py-2  px-3 mb-2 font-secondary rounded-lg text-base bg-gray-100 focus:outline-none focus:ring-2 focus:ring-red-500 transition-all duration-300  "
                    />
                    <div className="flex items-center mb-2">
                      <MdOutlinePassword className="text-base" />
                      <label className="text-base font-secondary flex items-center font-semibold px-2">
                        Enter Password
                      </label>
                    </div>
                    <div className="flex items-center gap-1">
                      <input
                        required
                        name="password"
                        type={hiddenPassword ? "text" : "password"}
                        placeholder="password"
                        onChange={handleInputChange}
                        className="  w-full py-2  px-3 mb-2 font-secondary rounded-lg text-base bg-gray-100 focus:outline-none focus:ring-2 focus:ring-red-500 transition-all duration-300  "
                      />
                      <button
                        type="button"
                        onClick={handleHiddenPassword}
                        className="absolute right-4 text-gray-600 text-xl bg-[#ebeeff] rounded-full p-1 hover:text-red-500 transition-all duration-300"
                      >
                        {hiddenPassword ? <FiEyeOff /> : <FiEye />}
                      </button>
                    </div>
                    <div className="flex items-center mb-2">
                      <MdOutlinePassword className="text-base" />
                      <label className="text-base font-secondary flex items-center font-semibold px-2">
                        Enter confirm Password
                      </label>
                    </div>
                    <div className=" flex items-center gap-1">
                      <input
                        required
                        name="confirmPassword"
                        type={hiddenConfirmPassword ? "text" : "password"}
                        placeholder="confirm Password"
                        onChange={handleInputChange}
                        className="  w-full py-2  px-3 mb-2 font-secondary rounded-lg text-base bg-gray-100 focus:outline-none focus:ring-2 focus:ring-red-500 transition-all duration-300  "
                      />
                      <button
                        type="button"
                        onClick={handleHiddenConfirmPassword}
                        className="absolute right-4 text-gray-600 text-xl bg-[#ebeeff] rounded-full p-1 hover:text-red-500 transition-all duration-300"
                      >
                        {hiddenConfirmPassword ? <FiEyeOff /> : <FiEye />}
                      </button>
                    </div>
                    <div className="flex items-center mb-2">
                      <MdOutlinePhoneEnabled className="text-base " />
                      <label className="text-base font-secondary flex items-center font-semibold px-2">
                        Phone Number
                      </label>
                    </div>
                    <input
                      required
                      name="phoneNumber"
                      type="number"
                      placeholder="Enter 10 digit Phone Number"
                      onChange={handleInputChange}
                      className="  w-full py-2  px-3 mb-2 font-secondary rounded-lg text-base bg-gray-100 focus:outline-none focus:ring-2 focus:ring-red-500 transition-all duration-300  "
                    />
                  </div>
                  <div className="mb-20 mt-2">
                    <button
                      type="submit"
                      className="w-full p-3 mb-2  text-lg rounded-lg  cursor-pointer font-tertiary button-color text-white font-bold "
                    >
                      Signup
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default SignupPage;

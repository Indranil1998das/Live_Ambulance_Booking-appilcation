import React from "react";
import { Link } from "react-router-dom";
import Swal from "sweetalert2";
import { AiOutlineMail } from "react-icons/ai";
import { MdOutlinePassword } from "react-icons/md";
import { FiEye } from "react-icons/fi";
import { FiEyeOff } from "react-icons/fi";
import Loader from "../components/Loader";
import {
  handlePostLoginAPI,
  handleErrorResetAndSuccess,
} from "../all_slices/userSlice";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
function LoginPage() {
  const Dispatch = useDispatch();
  const Navigate = useNavigate();
  const {
    loadingStatus,
    Success,
    userInfo,
    authStatus,
    errorstatusMessage,
    statusMessage,
  } = useSelector((state) => state.userAllInfo);
  const [hiddenPassword, setHiddenPassword] = React.useState(false);
  const handleHiddenPassword = () => {
    setHiddenPassword(!hiddenPassword);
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
  const handleLoginSubmit = (e) => {
    e.preventDefault();
    const fromData = new FormData(e.target);
    const obj = Object.fromEntries(fromData.entries());
    Dispatch(
      handlePostLoginAPI({
        email: obj.email,
        password: obj.password,
      })
    );
  };
  return (
    <>
      {loadingStatus ? (
        <Loader />
      ) : (
        <div className="h-screen w-full  background-image">
          <div className="h-full w-full bg-white/40 backdrop-blur-lg  flex flex-col items-center justify-center sm:flex-row sm:justify-evenly ">
            <div className="flex flex-col items-center justify-center m-3">
              <img
                src="LOGO.png"
                className="w-[40vmin] sm:w-[40vmin] logoStyle"
                alt="logo.png"
              />
              <h1 className="text-color font-bold  mt-3 title-color font-serif text-center text-sm  sm:text-lg md:text-xl ">
                ---ABS---
              </h1>
            </div>
            <div className="w-full flex flex-col  p-2  sm:w-[48%] md:justify-center sm:h-full ">
              <div className="m-1">
                <form onSubmit={handleLoginSubmit}>
                  <div className="flex items-center mb-1 text-black">
                    <AiOutlineMail className="text-lg mr-3   " />
                    <label className="text-lg flex items-center font-secondary font-semibold px-2  sm:text-base">
                      What's your email Id
                    </label>
                  </div>
                  <input
                    required
                    type="email"
                    name="email"
                    placeholder="email@example.com"
                    className="w-full py-3 px-4 font-secondary rounded-lg text-base bg-gray-100 focus:outline-none focus:ring-2 focus:ring-red-500 transition-all duration-300"
                    autoFocus
                  />
                  <div className="flex items-center mb-1 text-black">
                    <MdOutlinePassword className="text-lg  mr-3 " />
                    <label className="text-lg font-secondary font-semibold px-2 sm:text-base">
                      Enter Password
                    </label>
                  </div>
                  <div className="relative w-full flex items-center mb-2">
                    <input
                      required
                      type={hiddenPassword ? "text" : "password"}
                      name="password"
                      placeholder="Password"
                      className="w-full py-3 px-4 rounded-lg text-base font-secondary bg-gray-100 focus:outline-none focus:ring-2 focus:ring-red-500 transition-all duration-300"
                    />
                    <button
                      type="button"
                      onClick={handleHiddenPassword}
                      className="absolute right-4 text-gray-600 text-2xl bg-[#ebeeff] rounded-full p-1 hover:text-red-500 transition-all duration-300"
                    >
                      {hiddenPassword ? <FiEyeOff /> : <FiEye />}
                    </button>
                  </div>
                  <button
                    type="submit"
                    className="w-full p-3 mb-2 rounded-lg font-tertiary cursor-pointer font-bold text-white button-color"
                  >
                    Login
                  </button>
                </form>
                <p className="text-center text-black">
                  Join a fleet?
                  <Link
                    to="/sign-up-captain"
                    className="text-blue-600 font-tertiary"
                  >
                    SignUp as a Captain
                  </Link>
                </p>
              </div>
              <div className="w-full">
                <Link
                  to="/sign-up"
                  className="p-3 m-2 rounded-lg button-color  cursor-pointer flex  font-tertiary items-center justify-center font-bold text-white placeholder:text-base"
                >
                  SignUp as a User
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default LoginPage;

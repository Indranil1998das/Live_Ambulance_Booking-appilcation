import React from "react";
import { TfiMenu } from "react-icons/tfi";
import { IoClose } from "react-icons/io5";
import { IoNotifications } from "react-icons/io5";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
function CaptainSidePanel({
  isSideMenuOpen,
  toggleNotification,
  toggleSideMenu,
  handleLogout,
}) {
  const { bookingNotification } = useSelector((state) => state.bookingInfo);
  return (
    <>
      <div className="w-full  absolute top-0 flex  p-4 items-center justify-between z-50">
        <div className="flex items-center justify-center">
          <img
            src="/LOGO.png"
            className="w-[8vmin] lg:w-[6vmin] "
            alt="logo.png"
          />
        </div>
        <div className=" w-[20%] sm:w-[10%] flex items-center justify-between text-black">
          <div className="flex items-center">
            <IoNotifications
              className="text-2xl  cursor-pointer"
              onClick={toggleNotification}
            />
            <p className=" relative right-2 bottom-2  p-1 h-6  flex items-center justify-center text-sm rounded-full button-color text-white">
              {bookingNotification.length >= 10
                ? "10+"
                : bookingNotification.length}
            </p>
          </div>
          <TfiMenu
            className="text-2xl  cursor-pointer"
            onClick={toggleSideMenu}
          />
        </div>
      </div>
      <div
        className={`fixed top-0 right-0 p-3 h-screen w-auto bg-white/80 backdrop-blur-md shadow-lg transform transition-all duration-500 ease-in-out ${
          isSideMenuOpen
            ? "translate-x-0 opacity-100"
            : "translate-x-full opacity-0"
        } z-50`}
      >
        <div className=" h-[80%] flex flex-col justify-between ">
          <div className=" flex flex-col justify-between">
            <div className="flex justify-end p-4">
              <IoClose
                className="text-4xl text-gray-700 cursor-pointer hover:text-red-500 transition duration-300"
                onClick={toggleSideMenu}
              />
            </div>

            <div className="flex flex-col items-center mt-4 ">
              <ul className="w-full text-lg font-medium text-gray-800 space-y-3">
                <li className=" hover:text-xl duration-500 cursor-pointer">
                  My Profile
                </li>
                <li className=" hover:text-xl duration-500 cursor-pointer">
                  Booking History
                </li>
                <li className=" hover:text-xl duration-500 cursor-pointer">
                  Contact
                </li>
                <li className=" hover:text-xl duration-500 cursor-pointer">
                  About
                </li>
              </ul>
            </div>
          </div>
          <div className="w-full flex justify-center">
            <button
              className="px-6 py-2 text-white  cursor-pointer bg-red-500 hover:bg-red-600 rounded-md font-bold shadow-md transition duration-300 text-lg"
              onClick={handleLogout}
            >
              Log Out
            </button>
          </div>
        </div>
      </div>
    </>
  );
}

export default React.memo(CaptainSidePanel);

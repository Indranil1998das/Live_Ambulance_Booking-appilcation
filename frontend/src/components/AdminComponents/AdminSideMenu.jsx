import React from "react";
import { IoClose } from "react-icons/io5";
import { TfiMenu } from "react-icons/tfi";
import { GoDotFill } from "react-icons/go";
function AdminSideMenu({
  handleInfoOpen,
  handleRightSideMenu,
  isrightSideMenu,
  isNewRequestGet,
}) {
  return (
    <>
      <div className=" flex justify-end items-center overflow-hidden  ">
        <GoDotFill
          className={`${
            isNewRequestGet
              ? "text-red-500 animate-bounce relative top-2 left-3"
              : " hidden"
          }`}
        />
        <TfiMenu
          className=" mr-4 text-3xl cursor-pointer"
          onClick={handleRightSideMenu}
        />
        <div
          className={`fixed top-0 right-0 p-3 h-screen w-auto bg-white backdrop-blur-md shadow-lg transform transition-all duration-500 ease-in-out  z-50 ${
            isrightSideMenu
              ? "translate-x-0 opacity-100"
              : "translate-x-full opacity-0"
          } `}
        >
          <div className=" flex flex-col justify-between">
            <div className="flex justify-end p-4">
              <IoClose
                className="text-4xl text-gray-700 cursor-pointer hover:text-red-500 transition duration-300"
                onClick={handleRightSideMenu}
              />
            </div>
            <div className="flex flex-col items-center mt-4 ">
              <ul className="w-full text-lg font-medium text-gray-800 space-y-3">
                <li
                  className=" hover:text-xl duration-500 cursor-pointer"
                  onClick={handleInfoOpen}
                  id="booking_info"
                >
                  Bookings
                </li>
                <li
                  className=" hover:text-xl duration-500 cursor-pointer"
                  onClick={handleInfoOpen}
                  id="captains_info"
                >
                  Captains
                </li>
                <li
                  className=" hover:text-xl duration-500 cursor-pointer"
                  onClick={handleInfoOpen}
                  id="users_info"
                >
                  Users
                </li>
                <li
                  className=" hover:text-xl duration-500 cursor-pointer"
                  onClick={handleInfoOpen}
                  id="request_captain"
                >
                  <GoDotFill
                    className={`${
                      isNewRequestGet
                        ? " text-red-700 animate-ping relative left-2"
                        : "hidden"
                    }`}
                  />
                  Request
                </li>
                {/* <li
                  className=" hover:text-xl duration-500 cursor-pointer"
                  onClick={handleInfoOpen}
                  id="my_account"
                >
                  My Account
                </li> */}
                <li
                  className=" hover:text-xl duration-500 cursor-pointer"
                  onClick={handleInfoOpen}
                  id="charges_update"
                >
                  Charges Update
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default AdminSideMenu;

import React from "react";
import { useGSAP } from "@gsap/react";
import { IoIosArrowUp } from "react-icons/io";
import { IoIosArrowDown } from "react-icons/io";
import { RiMapPinUserLine } from "react-icons/ri";
import { RiMapPinLine } from "react-icons/ri";
import { LuIndianRupee } from "react-icons/lu";
import { useSelector } from "react-redux";
import gsap from "gsap";
function BookingPopUpPanel({
  isNotificationPanelOpen,
  isBookingPopUpPanelOpen,
  handleCancelThisBooking,
  handleAcceptThisBooking,
}) {
  const BookingPopupRef = React.useRef();
  const { bookingDetails } = useSelector((state) => state.bookingInfo);
  const [fullScreen, SetFullScreen] = React.useState(false);
  useGSAP(
    function () {
      if (isBookingPopUpPanelOpen && !isNotificationPanelOpen) {
        if (fullScreen) {
          gsap.to(BookingPopupRef.current, {
            height: "100%",
            zIndex: 50,
          });
        } else {
          gsap.to(BookingPopupRef.current, {
            height: "75%",
            zIndex: 0,
          });
        }
      } else {
        gsap.to(BookingPopupRef.current, {
          height: 0,
        });
      }
    },
    [isBookingPopUpPanelOpen, isNotificationPanelOpen, fullScreen]
  );
  const handlerFullScreen = () => {
    SetFullScreen(!fullScreen);
  };
  return (
    <>
      <div
        className="h-0 w-full background-image absolute  bottom-0 overflow-hidden"
        ref={BookingPopupRef}
      >
        {bookingDetails && (
          <>
            <div className=" w-full h-full flex flex-col items-center justify-center p-1text-black  text-black bg-white/40 backdrop-blur-lg">
              <div className=" w-full pt-3 pr-4 mt-2 flex justify-end text-black text-2xl">
                {fullScreen ? (
                  <IoIosArrowDown
                    onClick={handlerFullScreen}
                    className="cursor-pointer hover:text-red-600 duration-500"
                  />
                ) : (
                  <IoIosArrowUp
                    onClick={handlerFullScreen}
                    className="cursor-pointer hover:text-red-600 duration-500"
                  />
                )}
              </div>
              <div className=" w-full h-full flex flex-col  items-center justify-cente">
                <h2 className=" font-bold text-xl text-center p-1 font-secondary">
                  New Booking Available!
                </h2>
                <div className="h-full w-full  flex flex-col overflow-x-auto hiddenScrollber">
                  <div className="p-1 rounded-lg  mx-5 bg-white/80   flex items-center justify-between font-secondary">
                    <div className=" flex items-center gap-3">
                      <img
                        src=" https://images.rawpixel.com/image_800/czNmcy1wcml2YXRlL3Jhd3BpeGVsX2ltYWdlcy93ZWJzaXRlX2NvbnRlbnQvbHIvcm0zMjgtMzY2LXRvbmctMDhfMS5qcGc.jpg"
                        alt="abc"
                        className="w-[60px] h-[60px] rounded-full"
                      />
                      <p className=" font-semibold text-lg">Indranil das</p>
                    </div>
                    <p className=" font-semibold text-lg text-red-600">
                      {bookingDetails.distance / 1000}KM
                    </p>
                  </div>
                  <div className="flex flex-col gap-1 items-center justify-center  mt-1 w-full font-secondary   ">
                    <div className="flex  flex-col  items-center gap-2 justify-center w-full">
                      <div className="p-1 flex w-full items-center justify-center gap-1">
                        <RiMapPinUserLine className=" text-[30px]" />
                        <span className="w-[80%]">{bookingDetails.pickup}</span>
                      </div>
                      <div className="  p-1  flex w-full items-center justify-center gap-1">
                        <RiMapPinLine className=" text-[30px]" />
                        <span className="w-[80%]">
                          {bookingDetails.destination}
                        </span>
                      </div>
                    </div>
                    <div className=" flex  items-center justify-center gap-2 w-full sm:w-[30%]  font-secondary  ">
                      <h4 className=" font-semibold text-lg ">Cash</h4>
                      <div className=" flex items-center text-lg font-semibold gap-1">
                        <LuIndianRupee />
                        {bookingDetails.fare}
                      </div>
                    </div>
                  </div>
                  <div className="w-full flex  flex-col items-center text-white  mb-23 ">
                    <button
                      className=" bg-green-400 cursor-pointer  font-bold  font-tertiary m-1 flex items-center justify-center w-[80%] rounded-lg  text-lg  p-3 "
                      onClick={handleAcceptThisBooking}
                    >
                      Accept
                    </button>
                    <button
                      className=" button-color font-semibold cursor-pointer m-1 font-tertiary flex items-center justify-center w-[80%] rounded-lg  text-lg p-1 "
                      onClick={handleCancelThisBooking}
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </>
  );
}

export default React.memo(BookingPopUpPanel);

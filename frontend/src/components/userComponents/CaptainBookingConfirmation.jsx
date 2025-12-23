import React from "react";
import { RiMapPinUserLine } from "react-icons/ri";
import { IoIosArrowDown } from "react-icons/io";
import { IoIosArrowUp } from "react-icons/io";
import { RiMapPinLine } from "react-icons/ri";
import { useGSAP } from "@gsap/react";
import { useSelector } from "react-redux";
import gsap from "gsap";
function CaptainBookingConfirmation({
  isCaptainConfirmBookPanelOpen,
  toggleCancelBooking,
}) {
  const { bookingDetails } = useSelector((state) => state.bookingInfo);
  const captainConfrimBookingRef = React.useRef(null);
  const [fullScreen, SetFullScreen] = React.useState(false);
  useGSAP(
    function () {
      if (isCaptainConfirmBookPanelOpen) {
        if (fullScreen) {
          gsap.to(captainConfrimBookingRef.current, {
            height: "100%",
            zIndex: 50,
          });
        } else {
          gsap.to(captainConfrimBookingRef.current, {
            height: "55%",
            zIndex: 0,
          });
        }
      } else {
        gsap.to(captainConfrimBookingRef.current, {
          height: 0,
        });
      }
    },
    [isCaptainConfirmBookPanelOpen, fullScreen]
  );

  const handlerFullScreen = () => {
    SetFullScreen(!fullScreen);
  };
  return (
    <div
      className=" w-full overflow-hidden  absolute bottom-0 background-image  h-0"
      ref={captainConfrimBookingRef}
    >
      {bookingDetails && (
        <div className="w-full ounded-lg bg-white/45 backdrop-blur-3xl flex  h-full  flex-col items-center">
          <div className="w-full pt-3 pl-4 pr-4 flex items-center justify-end font-secondary text-black text-2xl">
            {fullScreen ? (
              <IoIosArrowDown
                className="cursor-pointer hover:text-red-600 duration-500"
                onClick={handlerFullScreen}
              />
            ) : (
              <IoIosArrowUp
                className="cursor-pointer hover:text-red-600 duration-500"
                onClick={handlerFullScreen}
              />
            )}
          </div>
          <div
            className={`h-full w-full  hiddenScrollber ${
              fullScreen
                ? " flex flex-col items-center justify-center"
                : "overflow-x-auto"
            }`}
          >
            <h2 className="text-black  pt-1 pb-1 font-bold text-xl text-center">
              Looking For Captain Confirmation
            </h2>
            <div className="flex flex-col gap-1 items-center justify-center mt-1 text-black w-full  ">
              <div className=" flex  items-center justify-center gap-2">
                <RiMapPinUserLine className="text-[30px]" />
                <span className="font-light text-lg w-[80%]">
                  {bookingDetails.pickup}
                </span>
              </div>
              <div className=" flex items-center justify-center gap-2">
                <RiMapPinLine className="text-[30px]" />
                <span className="font-light text-lg w-[80%]">
                  {bookingDetails.destination}
                </span>
              </div>

              <div className=" w-full  flex items-center justify-center mb-1">
                <p className="loaderTwo"></p>
              </div>
              <div className=" w-full flex items-center justify-center mb-11">
                <button
                  className=" p-2 button-color cursor-pointer rounded-lg w-[90%] mb-11  font-bold text-lg text-white sm:w-[60%]"
                  onClick={() => {
                    toggleCancelBooking();
                  }}
                >
                  Cancel Booking
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default React.memo(CaptainBookingConfirmation);

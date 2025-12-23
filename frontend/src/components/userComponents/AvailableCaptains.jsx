import React from "react";
import { useGSAP } from "@gsap/react";
import CaptainSummary from "./CaptainSummary";
import gsap from "gsap";
import { IoIosArrowUp } from "react-icons/io";
import { IoIosArrowDown } from "react-icons/io";
import { useSelector } from "react-redux";
function AvailableCaptains({
  isBookingPanelOpen,
  toggleBookingPanel,
  isSearchResultPanelOpen,
}) {
  const { nearbyCaptains } = useSelector((state) => state.userAllInfo);
  const openAvailableCaptainListRef = React.useRef(null);
  const [fullScreen, SetFullScreen] = React.useState(false);
  useGSAP(
    function () {
      if (!isBookingPanelOpen && isSearchResultPanelOpen) {
        if (fullScreen) {
          gsap.to(openAvailableCaptainListRef.current, {
            height: "87%",
          });
        } else {
          gsap.to(openAvailableCaptainListRef.current, {
            height: "55%",
          });
        }
      } else {
        gsap.to(openAvailableCaptainListRef.current, {
          height: 0,
        });
      }
    },
    [isBookingPanelOpen, fullScreen, isSearchResultPanelOpen]
  );
  const handlerFullScreen = () => {
    SetFullScreen(!fullScreen);
  };

  return (
    <div
      className="h-0 w-full absolute bottom-0 background-image overflow-hidden text-black"
      ref={openAvailableCaptainListRef}
    >
      <div className="  bg-white/40 backdrop-blur-lg  h-full w-full flex flex-col  justify-center ">
        <div className="flex justify-between items-center w-full p-2 font-secondary">
          <label className="font-bold text-lg">ALL Available Ambulances</label>
          <div className=" flex gap-3">
            {fullScreen ? (
              <IoIosArrowDown
                className=" text-2xl cursor-pointer"
                onClick={handlerFullScreen}
              />
            ) : (
              <IoIosArrowUp
                className=" text-2xl cursor-pointer"
                onClick={handlerFullScreen}
              />
            )}
          </div>
        </div>
        {nearbyCaptains.length === 0 ? (
          <div className=" text-lg  h-full w-full flex items-center justify-center">
            Not Found
          </div>
        ) : (
          <div className=" h-[100%] w-[100%] pb-20 overflow-x-auto hiddenScrollber ">
            {nearbyCaptains &&
              nearbyCaptains.map((data) => (
                <CaptainSummary
                  toggleBookingPanel={toggleBookingPanel}
                  captainData={data.info}
                  price={data.price}
                  time={data.time}
                  key={data.info._id}
                />
              ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default React.memo(AvailableCaptains);

import React from "react";
import { IoIosArrowDown } from "react-icons/io";
import { IoClose } from "react-icons/io5";
import { IoIosArrowUp } from "react-icons/io";
import { LuIndianRupee } from "react-icons/lu";
import { useGSAP } from "@gsap/react";
import { handleUnselectedCaptain } from "../../all_slices/userSlice";
import { useDispatch, useSelector } from "react-redux";
import { createBooking } from "../../all_slices/bookingSlices";
import gsap from "gsap";
function CaptainInfoWithBooking({
  isBookingPanelOpen,
  toggleBookingPanel,
  isCaptainConfirmBookPanelOpen,
}) {
  const [fullScreen, SetFullScreen] = React.useState(false);
  const Dispatch = useDispatch();
  const {
    originAddress,
    destinationAddress,
    originAddressCoordinate,
    destinationAddressCoordinate,
  } = useSelector((state) => state.locationInfo);
  const { userInfo, chosenCaptain } = useSelector((state) => state.userAllInfo);
  const handleConfirmBooking = () => {
    if (chosenCaptain && userInfo._id) {
      Dispatch(
        createBooking({
          selectedCaptainId: chosenCaptain.captainData._id,
          selectedCaptainPhoneNumber: chosenCaptain.captainData.phoneNumber,
          selectedCaptainName: chosenCaptain.captainData.fullName,
          pickup: originAddress,
          pickupCoordinate: originAddressCoordinate,
          destination: destinationAddress,
          destinationCoordinate: destinationAddressCoordinate,
          fare: chosenCaptain.price,
        })
      );
    }
  };
  const captainAllInfoAndBookingRef = React.useRef();
  useGSAP(
    function () {
      if (isBookingPanelOpen && !isCaptainConfirmBookPanelOpen) {
        if (fullScreen) {
          gsap.to(captainAllInfoAndBookingRef.current, {
            height: "90%",
            zIndex: 50,
          });
        } else {
          gsap.to(captainAllInfoAndBookingRef.current, {
            height: "60%",
            zIndex: 0,
          });
        }
      } else {
        gsap.to(captainAllInfoAndBookingRef.current, {
          height: 0,
        });
      }
    },
    [isBookingPanelOpen, isCaptainConfirmBookPanelOpen, fullScreen]
  );

  const handlerFullScreen = () => {
    SetFullScreen(!fullScreen);
  };
  return (
    <>
      <div
        className=" overflow-hidden w-full h-0 absolute bottom-0 background-image "
        ref={captainAllInfoAndBookingRef}
      >
        {chosenCaptain && (
          <>
            <div className=" bg-white/40 backdrop-blur-lg w-full  h-full flex flex-col items-center ">
              <div className="w-full pt-3 pl-4 pr-4 flex items-center  font-secondary justify-between text-black text-2xl">
                <IoClose
                  className="cursor-pointer hover:text-red-600 duration-500"
                  onClick={() => {
                    toggleBookingPanel();
                    Dispatch(handleUnselectedCaptain());
                  }}
                />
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
                className={`h-[80%] w-full   flex flex-col hiddenScrollber ${
                  fullScreen ? "justify-center items-center" : "overflow-x-auto"
                }`}
              >
                <div className=" flex flex-col items-center  mt-3 justify-center w-full text-black ">
                  <div className="flex flex-row gap-2 items-center bg-white/70 rounded-md p-2 ">
                    <img
                      src={chosenCaptain.captainData.profilePhoto.url}
                      alt="ambulance"
                      className={`object-fill  cursor-pointer rounded-full w-15 h-15`}
                    />
                    <div className="  flex flex-col items-start">
                      <p className=" flex items-center gap-1  font-bold">
                        <span>
                          {chosenCaptain.captainData.fullName.firstName}
                        </span>
                        <span>
                          {chosenCaptain.captainData.fullName.lastName}
                        </span>
                      </p>
                      <span className="text-sm font-light  md:text-base">
                        {chosenCaptain.captainData.email}
                      </span>
                    </div>
                    <p className=" text-red-500 font-semibold text-lg  flex flex-col items-center">
                      <span>{chosenCaptain.time} </span>{" "}
                      <span className=" text-sm"> Away</span>{" "}
                    </p>
                  </div>
                  <div className="flex  justify-center items-center mt-4 gap-2">
                    <div className=" flex flex-col items-start">
                      <span className="text-sm font-semibold  md:text-base">
                        {
                          chosenCaptain.captainData.ambulancesInfo
                            .ambulancesType
                        }
                      </span>
                      <span className="text-sm  font-light md:text-base">
                        {
                          chosenCaptain.captainData.ambulancesInfo
                            .ambulancesVehicleName
                        }
                      </span>
                      <span className="text-sm font-light md:text-base">
                        {
                          chosenCaptain.captainData.ambulancesInfo
                            .ambulancesNumberPlate
                        }
                      </span>
                      <div className=" flex items-center  justify-center  text-lg font-bold">
                        <LuIndianRupee />
                        <span> {chosenCaptain.price}</span>
                      </div>
                    </div>
                    <img
                      src={
                        chosenCaptain.captainData.ambulancesInfo
                          .ambulancesPhotos[0].url
                      }
                      alt="ambulance"
                      className="object-fill  rounded-full w-20 h-20"
                    />
                  </div>
                </div>
                <div className="w-full flex items-center justify-center  mt-2.5 mb-10">
                  <button
                    className=" w-[90%] sm:w-[50%]  text-white p-1  lg:p-2 text-lg font-tertiary  cursor-pointer font-bold button-color rounded-lg"
                    onClick={handleConfirmBooking}
                  >
                    Book
                  </button>
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </>
  );
}

export default React.memo(CaptainInfoWithBooking);

import React from "react";
import { useDispatch } from "react-redux";
import { handleGetAddressFromCoordinateAPI } from "../../all_slices/locationSlices";
import { handleResetDestinationAddressAndCoordinate } from "../../all_slices/locationSlices";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
function LiveLocationCapture({
  isAutoLocationGetPanelOpen,
  setIsAutoLocationGetPanelOpen,
  handleManualLoactionPanelOpen,
  setIsManualLocationPanelOpen,
}) {
  const Dispatch = useDispatch();
  const AutoLocationRef = React.useRef();
  const handlerUpload = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition((position) => {
        Dispatch(
          handleGetAddressFromCoordinateAPI({
            lat: position.coords.latitude,
            lng: position.coords.longitude,
          })
        );
        setIsAutoLocationGetPanelOpen(false);
        setIsManualLocationPanelOpen(true);
        Dispatch(handleResetDestinationAddressAndCoordinate());
      });
    }
  };

  useGSAP(
    function () {
      if (isAutoLocationGetPanelOpen) {
        gsap.to(AutoLocationRef.current, {
          height: "100vh",
        });
      } else {
        gsap.to(AutoLocationRef.current, {
          height: 0,
        });
      }
    },
    [isAutoLocationGetPanelOpen]
  );

  return (
    <>
      <div
        className=" h-0   absolute bottom-0 w-full overflow-hidden "
        ref={AutoLocationRef}
      >
        <div className="h-[80vh]  w-full flex flex-col items-center  text-black">
          <div className=" w-full  p-1 h-full flex flex-col items-center justify-between ">
            <div className=" px-1 font-secondary">
              <img
                src="https://www.lifewire.com/thmb/YBQuRMKxxhx3Zb3uJ1x-QOT6VsM=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/Maplocation_-5a492a4e482c52003601ea25.jpg"
                alt="LocationImage"
                className=" w-full h-[60vmin] sm:h-[30vmin]  lg:h-[40vmin] rounded-lg "
              />
              <div className=" flex flex-col  mt-6">
                <label className=" font-bold text-xl mb-2 lg:text-2xl">
                  Location Auto Get In Your Device
                </label>
                <p className=" font-light text-sm lg:text-lg">
                  Please enable location services for a smooth and accurate
                  pickup. Simply go to "View Site Information," then navigate to
                  "Site Settings" and allow access by turning on location
                  services.
                </p>
              </div>
            </div>

            <div className=" w-full p-2 mb-1 flex flex-col items-center gap-4 font-tertiary">
              <button
                className="w-full p-3 font-bold  rounded-sm button-color cursor-pointer text-white shadow-md transition duration-300"
                onClick={handlerUpload}
              >
                Continue
              </button>
              <button
                className="w-full p-3 font-bold rounded-sm text-white cursor-pointer bg-black/65 shadow-md transition duration-300"
                onClick={handleManualLoactionPanelOpen}
              >
                Enter pickup location manually
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default React.memo(LiveLocationCapture);

import React, { lazy, Suspense } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { useSelector } from "react-redux";
import Loader from "../Loader";
const LiveGoogleLiveForNavigation = lazy(() =>
  import("../GoogleMapsComponents/LiveGoogleLiveForNavigation")
);
function RideToPickupPanel({ isStartRideToPickUp, handlePickUpComplet }) {
  const startBookingRef = React.useRef();
  const { currentLocationOfCaptain } = useSelector(
    (state) => state.locationInfo
  );
  const { confirmBookingDetails } = useSelector((state) => state.bookingInfo);
  useGSAP(
    function () {
      if (isStartRideToPickUp) {
        gsap.to(startBookingRef.current, {
          height: "100%",
        });
      } else {
        gsap.to(startBookingRef.current, {
          height: 0,
        });
      }
    },
    [isStartRideToPickUp]
  );

  const [currentLocation, setCurrentLocation] = React.useState({
    lat: 0,
    lng: 0,
  });
  const [endLocation, setEndLocation] = React.useState({ lat: 0, lng: 0 });

  React.useEffect(() => {
    if (currentLocationOfCaptain && confirmBookingDetails) {
      setCurrentLocation({
        lat: currentLocationOfCaptain.lat,
        lng: currentLocationOfCaptain.lng,
      });
      setEndLocation({
        lat: confirmBookingDetails?.pickupCoordinate?.lat,
        lng: confirmBookingDetails?.pickupCoordinate?.lng,
      });
    }
  }, [currentLocationOfCaptain]);

  return (
    <>
      {confirmBookingDetails && currentLocationOfCaptain && (
        <div
          className="h-[100%] background-image bg-white w-full absolute  bottom-0 overflow-hidden"
          ref={startBookingRef}
        >
          <div className=" w-full h-full flex flex-col bg-white/40 backdrop-blur-lg  items-center  text-black ">
            <Suspense fallback={<Loader />}>
              <LiveGoogleLiveForNavigation
                startLocation={currentLocation}
                endLocation={endLocation}
              />
            </Suspense>
            <div className=" w-[90%] h-[30%] overflow-auto hiddenScrollber p-3 flex flex-col items-center  gap-3  mt-2">
              <div className=" flex flex-col gap-2 items-center justify-center">
                <span className=" font-bold text-lg w-full">
                  Pick Up Location :
                </span>
                <span className=" font-semibold flex items-center justify-center w-full ">
                  {confirmBookingDetails.pickup}
                </span>
                <div className=" flex items-start gap-1 ">
                  <span className=" font-bold  w-full">Connect Number :</span>
                  <span>{confirmBookingDetails.userPhoneNumber}</span>
                </div>
              </div>
              <div className=" w-full h-full  font-secondary flex items-center justify-center mb-11">
                <button
                  className="p-3 w-[90%]  sm:w-[60%] button-color text-lg font-tertiary rounded-lg font-bold text-white cursor-pointer"
                  onClick={handlePickUpComplet}
                >
                  Pick Up Done
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default React.memo(RideToPickupPanel);

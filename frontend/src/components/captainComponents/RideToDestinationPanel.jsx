import React, { lazy, Suspense } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { useSelector } from "react-redux";
import Loader from "../Loader";
// import LiveGoogleLiveForNavigation from "./LiveGoogleLiveForNavigation";
const LiveGoogleLiveForNavigation = lazy(() =>
  import("../GoogleMapsComponents/LiveGoogleLiveForNavigation")
);
function RideToDestinationPanel({
  isStartToDestination,
  handleBookingComplet,
}) {
  const { userInfo } = useSelector((state) => state.userAllInfo);
  const { currentLocationOfCaptain } = useSelector(
    (state) => state.locationInfo
  );
  const { confirmBookingDetails } = useSelector((state) => state.bookingInfo);
  const startBookingRef = React.useRef();
  useGSAP(
    function () {
      if (isStartToDestination) {
        gsap.to(startBookingRef.current, {
          height: "100%",
        });
      } else {
        gsap.to(startBookingRef.current, {
          height: 0,
        });
      }
    },
    [isStartToDestination]
  );
  const [currentLocation, setCurrentLocation] = React.useState({
    lat: 0,
    lng: 0,
  });
  const [endLoaction, setEndLocation] = React.useState({ lat: 0, lng: 0 });

  React.useEffect(() => {
    if (currentLocationOfCaptain && confirmBookingDetails) {
      setCurrentLocation({
        lat: Number(currentLocationOfCaptain.lat),
        lng: Number(currentLocationOfCaptain.lng),
      });
      setEndLocation({
        lat: confirmBookingDetails?.destinationCoordinate?.lat,
        lng: confirmBookingDetails?.destinationCoordinate?.lng,
      });
    }
  }, [currentLocationOfCaptain]);
  return (
    <>
      {confirmBookingDetails !== null && (
        <div
          className="h-0  background-image bg-white w-full absolute  bottom-0 overflow-hidden"
          ref={startBookingRef}
        >
          <div className=" w-full bg-white/40 backdrop-blur-lg h-full flex flex-col items-center  text-black">
            <Suspense fallback={<Loader />}>
              <LiveGoogleLiveForNavigation
                startLocation={currentLocation}
                endLocation={endLoaction}
              />
            </Suspense>
            <div className=" w-[90%] h-[30%] overflow-auto hiddenScrollber p-3 flex flex-col items-center  gap-3  mt-2">
              <div className=" flex flex-col gap-2 items-center justify-center">
                <span className=" font-bold text-lg w-full">Destination :</span>
                <span className=" font-semibold flex items-center justify-center w-full ">
                  {confirmBookingDetails.destination}
                </span>
              </div>
              <div className=" w-full h-full  font-secondary flex items-center justify-center mb-11">
                <button
                  className="p-3 w-[90%]  sm:w-[60%] button-color text-lg font-tertiary rounded-lg font-bold text-white cursor-pointer"
                  onClick={handleBookingComplet}
                >
                  Complet Booking
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default RideToDestinationPanel;

import React from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { useSelector } from "react-redux";
import LiveGoogleNavigationForUser from "../GoogleMapsComponents/LiveGoogleNavigationForUser";
function ConfirmRideAndLocationPanel({
  isConfrimPanelOpen,
  toggleCancelBooking,
  isPickUpDone,
  destination,
}) {
  const { confirmBookingDetails, captainDeteils } = useSelector(
    (state) => state.bookingInfo
  );
  const { currentLocationOfCaptain } = useSelector(
    (state) => state.locationInfo
  );

  const confirmBookingRef = React.useRef(null);
  const [pickupLocation, setPickupLocation] = React.useState({
    lat: 0,
    lng: 0,
  });
  const [captainLocation, setCaptainLocation] = React.useState({
    lat: 0,
    lng: 0,
  });

  const [destinationLocation, setDestinationLocation] = React.useState({
    lat: 0,
    lng: 0,
  });

  useGSAP(
    function () {
      if (isConfrimPanelOpen) {
        gsap.to(confirmBookingRef.current, {
          height: "100%",
          // zIndex: 50,
        });
      } else {
        gsap.to(confirmBookingRef.current, {
          height: 0,
        });
      }
    },
    [isConfrimPanelOpen]
  );
  React.useEffect(() => {
    if (currentLocationOfCaptain && confirmBookingDetails) {
      const pickupLocations = confirmBookingDetails.pickupCoordinate;
      const captainLocations = currentLocationOfCaptain;
      const destinationLocations = confirmBookingDetails.destinationCoordinate;
      setPickupLocation(pickupLocations);
      setDestinationLocation(destinationLocations);
      setCaptainLocation(captainLocations);
    }
    if (confirmBookingDetails && captainDeteils) {
      const captainLocations = captainDeteils.location;
      const pickupLocations = confirmBookingDetails.pickupCoordinate;
      const destinationLocations = confirmBookingDetails.destinationCoordinate;
      setPickupLocation(pickupLocations);
      setDestinationLocation(destinationLocations);
      setCaptainLocation(captainLocations);
    }
  }, [confirmBookingDetails, captainDeteils]);

  return (
    <>
      <div
        className="h-0 w-full absolute  background-image  bg-white bottom-0 overflow-hidden"
        ref={confirmBookingRef}
      >
        {confirmBookingDetails && captainDeteils ? (
          <div className=" w-full h-full flex flex-col overflow-hidden  items-center bg-white/40 backdrop-blur-2xl  p-1text-black">
            <LiveGoogleNavigationForUser
              captainLocation={captainLocation}
              destinationLocation={destinationLocation}
              pickupLocation={pickupLocation}
              isPickUpDone={isPickUpDone}
              destination={destination}
            />
            <div className=" w-full h-[50%]  overflow-auto  hiddenScrollber ">
              <div className=" w-full  flex flex-col items-center p-1 justify-center text-black font-secondary">
                <div className=" flex items-center gap-4">
                  <img
                    src={captainDeteils.profilePhoto.url}
                    className="w-20 h-20 rounded-full z-50"
                  />
                  <p className=" flex gap-1 font-bold text-lg ">
                    <span>{captainDeteils.fullName.firstName}</span>
                    <span>{captainDeteils.fullName.lastName}</span>
                  </p>
                </div>
                <div className=" flex gap-2 items-center">
                  <span className=" font-semibold">Connect No : </span>
                  <span>{captainDeteils.phoneNumber}</span>
                </div>
                <span className="font-light">
                  {captainDeteils.ambulancesInfo.ambulancesVehicleName}
                </span>
                <span className=" font-light">
                  {captainDeteils.ambulancesInfo.ambulancesNumberPlate}
                </span>
                {!isPickUpDone && (
                  <div className="w-full flex  justify-center mb-16">
                    <button
                      className=" p-2 text-lg w-[70%] bg-red-500 font-bold text-white rounded-lg cursor-pointer"
                      onClick={toggleCancelBooking}
                    >
                      Cancel
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        ) : (
          <></>
        )}
      </div>
    </>
  );
}

{
  /* <button
                    className=" p-2 text-lg bg-red-500 font-bold text-white rounded-lg cursor-pointer"
                    onClick={toggleCancelBooking}
                  >
                    Cancel
                  </button> */
}
export default ConfirmRideAndLocationPanel;

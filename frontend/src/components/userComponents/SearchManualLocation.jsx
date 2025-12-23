import React from "react";
import { IoHome } from "react-icons/io5";
import { FaHospitalAlt } from "react-icons/fa";
import { IoIosArrowDown } from "react-icons/io";
import { BsArrowDown } from "react-icons/bs";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import LocationListView from "./LocationListView";
import LocationHospitalListView from "./LocationHospitalListView";
import LocationInput from "./LocationInput";
import { handleGetCaptainInRadiusAPI } from "../../all_slices/userSlice";
import {
  handleResetDestinationAddressAndCoordinate,
  handleResetOriginAddressAndCoordinate,
  handleGetLocationSuggestionsAPI,
  handleGetLocationSuggestionsHospitalAPI,
  handleSuggestionReset,
  handleGetCoordinateFromAddressAPI,
} from "../../all_slices/locationSlices";
import { useDispatch, useSelector } from "react-redux";
import Swal from "sweetalert2";

function SearchManualLocation({
  handleSearchResultPanelOpen,
  isManualLocationPanelOpen,
  isSuggestionOpen,
  setIsSuggestionOpen,
  isSearchResultPanelOpen,
  isSuggestionOpenHospital,
  setIsSuggestionOpenHospital,
  destination,
}) {
  const { originAddress, destinationAddress, originAddressCoordinate } =
    useSelector((state) => state.locationInfo);
  const Dispatch = useDispatch();
  const [currentLocation, setCurrentLocation] = React.useState("");
  const [destinationLocation, setDestinationLocation] = React.useState("");
  const [isCurrentLocationHidden, setIsCurrentLocationHidden] =
    React.useState(false);
  const locationSearchRef = React.useRef(null);
  const [isDestinationLocationHidden, setIsDestinationLocationHidden] =
    React.useState(false);

  React.useEffect(() => {
    setDestinationLocation(destinationAddress);
  }, [destinationAddress]);
  React.useEffect(() => {
    setCurrentLocation(originAddress);
  }, [originAddress]);

  const handleCleanCurrentLocationInput = () => {
    Dispatch(handleResetOriginAddressAndCoordinate());
    setCurrentLocation("");
  };
  const handleCleanDestinationLocationInput = () => {
    Dispatch(handleResetDestinationAddressAndCoordinate());
    setDestinationLocation("");
  };

  const handleOpenCurrentLocationSuggestions = (e) => {
    Dispatch(handleGetLocationSuggestionsAPI(e.target.value));
    setCurrentLocation(e.target.value);
    setIsSuggestionOpen(true);
    setIsDestinationLocationHidden(true);
  };

  const handleOpenDestinationLocationSuggestions = (e) => {
    if (destination === "Home") {
      Dispatch(handleGetLocationSuggestionsAPI(e.target.value));
    } else {
      Dispatch(handleGetLocationSuggestionsHospitalAPI(e.target.value));
    }
    setDestinationLocation(e.target.value);
    setIsSuggestionOpenHospital(true);
    setIsCurrentLocationHidden(true);
  };

  const handleCloseSuggestions = () => {
    Dispatch(handleSuggestionReset());
    setIsSuggestionOpen(false);
    setIsSuggestionOpenHospital(false);
    setIsCurrentLocationHidden(false);
    setIsDestinationLocationHidden(false);
  };

  const handleUpdateLoactionAndCoordinate = (value) => {
    if (isDestinationLocationHidden) {
      setCurrentLocation(value);
      Dispatch(
        handleGetCoordinateFromAddressAPI({
          address: value,
          typeOfAddress: "originAddress",
          inputFieldName: "myLocation",
        })
      );
    }
    if (isCurrentLocationHidden) {
      setDestinationLocation(value);
      Dispatch(
        handleGetCoordinateFromAddressAPI({
          address: value,
          typeOfAddress: "destinationAddress",
          inputFieldName: `${destination === "Home" ? "Home" : "Hospital"}`,
        })
      );
    }
  };

  useGSAP(
    function () {
      if (!isSearchResultPanelOpen) {
        if (isSuggestionOpen || isSuggestionOpenHospital) {
          gsap.to(locationSearchRef.current, {
            height: "85vh",
          });
        } else {
          gsap.to(locationSearchRef.current, {
            height: "auto",
          });
        }
      } else {
        gsap.to(locationSearchRef.current, {
          height: 0,
        });
      }
    },
    [isSuggestionOpen, isSearchResultPanelOpen, isSuggestionOpenHospital]
  );
  return (
    <>
      <div
        className={`${
          isManualLocationPanelOpen
            ? "w-full background-image overflow-hidden absolute bottom-0  text-black"
            : "hidden"
        }`}
        ref={locationSearchRef}
      >
        <div className=" w-full flex h-full flex-col  bg-white/60 backdrop-blur-lg ">
          <div className="w-full flex flex-col items-center  font-secondary  p-2 ">
            <div
              className={
                isSuggestionOpen || isSuggestionOpenHospital
                  ? " w-full p-1 flex justify-end "
                  : "hidden"
              }
            >
              <IoIosArrowDown
                className="text-2xl cursor-pointer hover:text-red-600 duration-500"
                onClick={handleCloseSuggestions}
              />
            </div>
            <div className="w-full h-[80%] flex flex-col overflow-x-hidden hiddenScrollber ">
              {destination !== "Hospital" ? (
                <>
                  <LocationInput
                    title={"Your Location"}
                    icon={
                      <FaHospitalAlt className="text-lg text-black mr-4 md:text-xl" />
                    }
                    placeholder={"Enter Your Location"}
                    onChange={handleOpenCurrentLocationSuggestions}
                    onClean={handleCleanCurrentLocationInput}
                    value={currentLocation}
                    isHidden={isCurrentLocationHidden}
                  />
                  {!isDestinationLocationHidden && !isCurrentLocationHidden && (
                    <div className=" w-full flex justify-end pr-4">
                      <div className=" w-full flex justify-end pr-4">
                        <BsArrowDown className="absolute right-6 text-3xl" />
                      </div>
                    </div>
                  )}

                  <LocationInput
                    title={"Home Location"}
                    placeholder={"Enter your Location"}
                    icon={
                      <IoHome className="text-lg text-black mr-4 md:text-xl" />
                    }
                    onChange={handleOpenDestinationLocationSuggestions}
                    onClean={handleCleanDestinationLocationInput}
                    value={destinationLocation}
                    isHidden={isDestinationLocationHidden}
                  />
                </>
              ) : (
                <>
                  <LocationInput
                    title={"your Location"}
                    placeholder={"Enter your Location"}
                    icon={
                      <IoHome className="text-lg text-black mr-4 md:text-xl" />
                    }
                    value={currentLocation}
                    onChange={handleOpenCurrentLocationSuggestions}
                    onClean={handleCleanCurrentLocationInput}
                    isHidden={isCurrentLocationHidden}
                  />
                  {!isDestinationLocationHidden && !isCurrentLocationHidden && (
                    <div className=" w-full flex justify-end pr-4">
                      <BsArrowDown className="absolute right-6 text-3xl" />
                    </div>
                  )}
                  <LocationInput
                    title={"Hospital Name"}
                    icon={
                      <FaHospitalAlt className="text-lg text-black mr-4 md:text-xl" />
                    }
                    placeholder={"Enter Hospital Name"}
                    value={destinationLocation}
                    onChange={handleOpenDestinationLocationSuggestions}
                    onClean={handleCleanDestinationLocationInput}
                    isHidden={isDestinationLocationHidden}
                  />
                </>
              )}
              <div
                className={` ${
                  isSuggestionOpen || isSuggestionOpenHospital
                    ? "hidden "
                    : "w-full mt-3 mb-20 flex justify-center  items-center"
                }`}
              >
                <button
                  className=" w-[80%] p-3  text-base md:text-lg mb-1 rounded-lg font-tertiary text-white cursor-pointer font-bold button-color"
                  onClick={() => {
                    if (
                      currentLocation.length !== 0 &&
                      destinationLocation.length !== 0
                    ) {
                      handleSearchResultPanelOpen();
                      Dispatch(
                        handleGetCaptainInRadiusAPI({
                          Ltd: originAddressCoordinate.lat,
                          Lng: originAddressCoordinate.lng,
                          originAddress: originAddress,
                          destinationAddress: destinationAddress,
                        })
                      );
                    } else {
                      Swal.fire({
                        icon: "error",
                        title: "Oops...",
                        text: "Please Enter All Fields",
                      });
                    }
                  }}
                >
                  Search For Ambulances
                </button>
              </div>
            </div>
          </div>
          <div className=" h-full w-full rounded-b-lg font-secondary">
            <LocationListView
              isSuggestionOpen={isSuggestionOpen}
              handleUpdateLoactionAndCoordinate={
                handleUpdateLoactionAndCoordinate
              }
              handleCloseSuggestions={handleCloseSuggestions}
              isSuggestionOpenHospital={isSuggestionOpenHospital}
            />
            <LocationHospitalListView
              isSuggestionOpen={isSuggestionOpen}
              handleUpdateLoactionAndCoordinate={
                handleUpdateLoactionAndCoordinate
              }
              handleCloseSuggestions={handleCloseSuggestions}
              isSuggestionOpenHospital={isSuggestionOpenHospital}
            />
          </div>
        </div>
      </div>
    </>
  );
}

export default React.memo(SearchManualLocation);

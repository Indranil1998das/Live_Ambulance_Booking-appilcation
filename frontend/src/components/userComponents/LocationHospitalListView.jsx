import React from "react";
import AvailableLocations from "./AvailableLocations";
import { useSelector } from "react-redux";
function LocationHospitalListView({
  handleUpdateLoactionAndCoordinate,
  handleCloseSuggestions,
  isSuggestionOpenHospital,
}) {
  const { suggestedLocations } = useSelector((state) => state.locationInfo);
  return (
    <div
      className={` ${
        isSuggestionOpenHospital ? " w-full  h-full  " : "hidden"
      }`}
    >
      <div className="w-full h-[87%] overflow-x-auto hiddenScrollber">
        {suggestedLocations &&
          suggestedLocations.map((item, index) => (
            <AvailableLocations
              value={item}
              key={index}
              handleUpdateLoactionAndCoordinate={
                handleUpdateLoactionAndCoordinate
              }
              handleCloseSuggestions={handleCloseSuggestions}
            />
          ))}
      </div>
    </div>
  );
}

export default LocationHospitalListView;

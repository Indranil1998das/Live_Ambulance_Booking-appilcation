import React from "react";
import { MdLocationPin } from "react-icons/md";
function AvailableLocations({
  value,
  handleUpdateLoactionAndCoordinate,
  handleCloseSuggestions,
}) {
  return (
    <div className=" m-1.5 cursor-pointer">
      <div
        className=" p-1 flex items-center  gap-2 font-secondary hover:bg-red-500 duration-500 rounded-md"
        onClick={() => {
          handleUpdateLoactionAndCoordinate(value);
          handleCloseSuggestions();
        }}
      >
        <h2>
          <MdLocationPin className=" text-2xl" />
        </h2>
        <label className="text-lg">{value}</label>
      </div>
    </div>
  );
}

export default AvailableLocations;

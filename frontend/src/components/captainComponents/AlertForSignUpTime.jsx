import React from "react";
import { IoClose } from "react-icons/io5";
function AlertForSignUpTime({ handleCloseAlert }) {
  return (
    <div className=" absolute top-0 h-full w-full bg-white/30 flex items-center justify-center">
      <div className=" bg-white w-[80vmin] rounded-md text-black p-8">
        <div className=" flex justify-between p-2">
          <h1 className=" font-bold text-2xl w-full text-center">Note*</h1>
          <IoClose
            className=" text-2xl cursor-pointer hover:text-3xl duration-500"
            onClick={handleCloseAlert}
          />
        </div>
        <div className=" w-full h-full flex flex-col items-center justify-center p-2">
          <div className=" font-semibold text-lg">
            Based on the available facilities, we will choose that type of
            ambulance you have Like Basic Life Support (BLS) Ambulance, or
            Advanced Life Support (ALS) Ambulance.
          </div>
        </div>
      </div>
    </div>
  );
}

export default AlertForSignUpTime;

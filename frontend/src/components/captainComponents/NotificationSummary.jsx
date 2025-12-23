import React from "react";

function NotificationSummary({ Info, handleShowtheBookingInfo }) {
  console.log(Info);
  return (
    <>
      <div
        className=" bg-white/55 backdrop-blur-lg flex items-center cursor-pointer  flex-col sm:flex-row justify-evenly p-2 gap-3  sm:gap-0 border border-red-300 rounded-lg m-1 font-secondary"
        onClick={() => handleShowtheBookingInfo(Info)}
      >
        <p className="font-light w-[60%]  ">
          <span>{Info.destination}</span>
        </p>
        <h5 className=" font-bold "> New Booking Requested!!!</h5>
      </div>
    </>
  );
}

export default NotificationSummary;

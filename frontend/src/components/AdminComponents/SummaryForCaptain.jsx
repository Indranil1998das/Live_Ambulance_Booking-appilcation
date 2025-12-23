import React from "react";
function SummaryForCaptain({ data }) {
  return (
    <>
      <div className=" w-[98%] m-2 bg-red-400/70 text-white rounded-lg p-3 flex flex-wrap items-center justify-center gap-4">
        <img
          src={data.profilePhoto.url}
          className=" w-18 h-18  relative left-[60px] rounded-full"
          alt="abc"
        />
        <img
          src={data.ambulancesInfo.ambulancesPhotos[0].url}
          className=" w-18 h-18 rounded-full"
          alt="abc"
        />
        <div className=" flex gap-1 items-center">
          <label className=" font-bold ">ID:</label>
          <p className=" font-light text-lg ">"{data._id}"</p>
        </div>
        <div className=" flex gap-1 items-center">
          <label className=" font-bold ">User's Name:</label>
          <p className=" font-light text-lg flex gap-1">
            <span>{data.fullName.firstName}</span>
            <span>{data.fullName.lastName}</span>
          </p>
        </div>
      </div>
    </>
  );
}

export default SummaryForCaptain;

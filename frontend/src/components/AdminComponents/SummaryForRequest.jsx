import React from "react";

function SummaryForRequest({ handleShowFullRequestInfo, data }) {
  return (
    <div className=" w-[98%] m-2 bg-white/90  rounded-lg p-3 flex flex-wrap items-center justify-center gap-4">
      <img
        src={data.captainInfo.profilePhoto.url}
        className=" w-18 h-18 rounded-full"
        alt="abc"
      />
      <img
        src={data.captainInfo.ambulancesInfo.ambulancesPhotos[0].url}
        className=" w-20  relative right-[50px] h-20 rounded-full"
        alt="abc"
      />
      <div className=" flex gap-1 items-center">
        <label className=" font-bold ">Request's ID:</label>
        <p className=" font-light text-lg ">"{data._id}"</p>
      </div>
      <div className=" flex gap-1 items-center">
        <label className=" font-bold ">Captain Name:</label>
        <p className=" font-light text-lg  flex gap-1">
          <span>{data.captainInfo.fullName.firstName}</span>
          <span>{data.captainInfo.fullName.lastName}</span>
        </p>
      </div>
      <div className=" flex gap-1 items-center">
        <label className=" font-bold ">Ambulance Type:</label>
        <p className=" font-light text-lg ">
          {data.captainInfo.ambulancesInfo.ambulancesType}
        </p>
      </div>
      <div className=" flex gap-1 items-center">
        <label className=" font-bold  ">Date:</label>
        <time datetime={data.captainInfo.createdAt}>February 21, 2024</time>
      </div>
      <button
        className=" p-2 button-color text-white rounded-lg cursor-pointer"
        onClick={() => {
          handleShowFullRequestInfo(data);
        }}
      >
        Click to see all Info
      </button>
    </div>
  );
}

export default SummaryForRequest;

import React from "react";
import { IoClose } from "react-icons/io5";
import SummaryForCaptain from "./SummaryForCaptain";
import { useSelector } from "react-redux";
function AllCaptainsList({ handleCloseInfo }) {
  const { allCaptainsDetails } = useSelector((state) => state.admin);
  return (
    <>
      <div className="h-full w-full flex flex-col justify-center">
        <div className="flex items-center justify-between p-3">
          <h2 className="font-bold text-2xl text-center">
            All Captains Information
          </h2>
          <IoClose
            className=" text-3xl cursor-pointer"
            onClick={handleCloseInfo}
          />
        </div>
        <div className="  h-full w-full p-3 flex flex-col overflow-x-hidden hiddenScrollber items-center font-secondary">
          {allCaptainsDetails.length !== 0 &&
            allCaptainsDetails.map((data) => (
              <SummaryForCaptain key={data._id} data={data} />
            ))}
        </div>
      </div>
    </>
  );
}

export default AllCaptainsList;

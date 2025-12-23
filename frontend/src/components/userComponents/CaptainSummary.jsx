import React from "react";
import { LiaRupeeSignSolid } from "react-icons/lia";
import { handleSelectedCaptain } from "../../all_slices/userSlice";
import { useDispatch } from "react-redux";
function CaptainSummary({ toggleBookingPanel, captainData, price, time }) {
  const ambulanceInfo = captainData.ambulancesInfo;
  const Dispatch = useDispatch();
  return (
    <>
      <div
        className="flex items-center justify-between m-2 bg-[#d8d8d86d]  font-secondary text-black p-2 sm:p-2 cursor-pointer rounded-md  hover:border hover:border-red-300 duration-500 "
        onClick={() => {
          toggleBookingPanel();
          Dispatch(
            handleSelectedCaptain({
              captainData,
              price,
              time,
            })
          );
        }}
      >
        <div>
          <img
            src="https://hda.gov.in/images/ambulance.png"
            alt="abmulance"
            className="w-10"
          />
        </div>
        <div className="mx-5">
          <p className="font-bold text-sm">{ambulanceInfo.ambulancesType}</p>
          <p className="font-semibold text-base "> {`${time} away`}</p>
          <div className="flex flex-col justify-start">
            <p className="text-sm">{ambulanceInfo.ambulancesNumberPlate}</p>
            <div className=" flex gap-1 flex-wrap items-center">
              {ambulanceInfo.facilities &&
                ambulanceInfo.facilities.slice(0, 2).map((i, index) => (
                  <p className="font-semibold text-sm" key={index}>
                    {i}
                    {index !== 1 && <span> ,</span>}
                  </p>
                ))}
              <span className="font-semibold text-sm">etc</span>
            </div>
          </div>
        </div>
        <div className="flex items-center justify-center ">
          <LiaRupeeSignSolid className=" text-lg sm:text-base md:text-lg" />
          <span className="text-lg sm:text-base md:text-lg ">{price}</span>
        </div>
      </div>
    </>
  );
}

export default CaptainSummary;

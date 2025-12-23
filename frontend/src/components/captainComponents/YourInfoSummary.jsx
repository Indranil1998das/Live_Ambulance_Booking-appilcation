import React from "react";
import { useSelector } from "react-redux";
function YourInfoSummary() {
  const { userInfo } = useSelector((state) => state.userAllInfo);
  return (
    <>
      {Object.keys(userInfo).length !== 0 ? (
        <div className="background-image h-[40vh] w-full   absolute  bottom-0 text-black overflow-hidden">
          <div className="h-full w-full  flex  justify-center items-start bg-white/40 backdrop-blur-lg ">
            <div className="flex w-full md:w-[80%] py-6  items-center justify-center p-2 ">
              <div className=" flex items-center gap-3 p-1 ">
                <img
                  src={userInfo.profilePhoto.url}
                  alt="abc"
                  className="w-14 h-14 rounded-full"
                />
                <img
                  src={userInfo.ambulancesInfo.ambulancesPhotos[0].url}
                  className="  w-14 h-14 object-cover relative  right-8  rounded-full "
                  alt="ambulance"
                />
                <div className=" flex flex-col items-start">
                  <p className=" font-semibold text-lg">
                    <span>{userInfo.fullName.firstName}</span>
                    <span> </span>
                    <span>{userInfo.fullName.lastName}</span>
                  </p>
                  <span className=" font-light text-lg">{userInfo.email}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <></>
      )}
    </>
  );
}

export default YourInfoSummary;

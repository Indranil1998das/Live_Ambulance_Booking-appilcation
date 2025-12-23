import React from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { AiOutlineMail } from "react-icons/ai";
import { MdDriveFileRenameOutline } from "react-icons/md";
import { TbLicense } from "react-icons/tb";
import { LuUpload } from "react-icons/lu";
import { PiAmbulanceLight } from "react-icons/pi";
import { IoPricetagOutline } from "react-icons/io5";
import { useSelector, useDispatch } from "react-redux";
import { updateCaptainStatus } from "../../all_slices/adminSlices";
import Swal from "sweetalert2";
function RequestFullInfo({
  selectedRequest,
  handleCloseFullRequestInfo,
  isInfoShow,
}) {
  const Dispatch = useDispatch();
  const showRef = React.useRef(null);
  const { updateStatus } = useSelector((state) => state.admin);
  React.useEffect(() => {
    if (updateStatus) {
      Swal.fire({
        icon: "success",
        iconColor: "red",
        confirmButtonColor: "red",
        text: updateStatus,
      });
      handleCloseFullRequestInfo();
    }
  }, [updateStatus]);
  useGSAP(
    function () {
      if (isInfoShow) {
        gsap.to(showRef.current, {
          height: "100%",
        });
      } else {
        gsap.to(showRef.current, {
          height: 0,
        });
      }
    },
    [isInfoShow]
  );

  const handleToAccept = () => {
    Dispatch(
      updateCaptainStatus({
        id: selectedRequest._id,
        status: "approved",
      })
    );
  };
  const handleToReject = () => {
    Dispatch(
      updateCaptainStatus({
        id: selectedRequest._id,
        status: "rejected",
      })
    );
  };
  return (
    <>
      <div
        className="h-0 w-full background-image overflow-hidden text-black"
        ref={showRef}
      >
        {selectedRequest && (
          <div className=" w-full h-full bg-white/40 backdrop-blur-lg overflow-x-auto hiddenScrollber">
            <div className="m-3">
              <div className="md:flex flex-row  font-secondary  items-center  justify-center gap-6">
                <div className="md:w-[48%] ">
                  <h2 className="text-lg font-semibold md-3 md:mb-3 mt-3 mr-3">
                    Parsonal Information :--
                  </h2>
                  <div className="flex items-center mb-2">
                    <div className=" flex items-center gap-1">
                      <MdDriveFileRenameOutline className="text-base" />
                      <label className="text-base flex items-center font-semibold px-2 ">
                        Name :
                      </label>
                    </div>
                    <p className=" font-light flex gap-1">
                      <span>
                        {selectedRequest.captainInfo.fullName.firstName}
                      </span>
                      <span>
                        {selectedRequest.captainInfo.fullName.lastName}
                      </span>
                    </p>
                  </div>
                  <div className="flex items-center mb-2">
                    <div className=" flex items-center gap-1">
                      <AiOutlineMail className="text-base " />
                      <label className="text-base flex items-center font-semibold px-2">
                        Email Id :
                      </label>
                    </div>
                    <p className=" font-light ">
                      <span>{selectedRequest.captainInfo.email}</span>
                    </p>
                  </div>

                  <div className="flex items-center mb-2">
                    <div className=" flex items-center gap-1">
                      <TbLicense className="text-base" />
                      <label className="text-base flex items-center font-semibold px-2">
                        Enter License Number :
                      </label>
                    </div>
                    <p className=" font-light ">
                      <span>{selectedRequest.captainInfo.licenseNumber}</span>
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center mb-2">
                    <div className=" flex items-center gap-1">
                      <LuUpload className="text-base" />
                      <label className="text-base flex items-center font-semibold px-2">
                        Upload License Photo :
                      </label>
                    </div>
                    <div className=" flex gap-2 ">
                      {selectedRequest.captainInfo.licensePhoto.length !== 0 &&
                        selectedRequest.captainInfo.licensePhoto.map((data) => (
                          <img
                            src={data.url}
                            className=" w-50 h-30 rounded-lg"
                          />
                        ))}
                    </div>
                  </div>
                  <div className="flex items-center mb-2">
                    <div className=" flex items-center gap-1">
                      <TbLicense className="text-base" />
                      <label className="text-base flex items-center font-semibold px-2">
                        Enter adharCard Number :
                      </label>
                    </div>
                    <p className=" font-light">
                      {selectedRequest.captainInfo.adharCardNumber}{" "}
                    </p>
                  </div>
                  <div className="flex items-center mb-2">
                    <div className=" flex items-center gap-1">
                      <LuUpload className="text-base" />
                      <label className="text-base flex items-center font-semibold px-2">
                        Upload AdharCard Photo :
                      </label>
                    </div>
                    <div className=" flex gap-2 ">
                      {selectedRequest.captainInfo.adharCardPhoto.length !==
                        0 &&
                        selectedRequest.captainInfo.adharCardPhoto.map(
                          (data) => (
                            <img
                              src={data.url}
                              className=" w-50 h-30 rounded-lg"
                            />
                          )
                        )}
                    </div>
                  </div>

                  <div className="flex items-center mb-2">
                    <div className=" flex items-center gap-1">
                      <LuUpload className="text-base" />
                      <label className="text-base flex items-center font-semibold px-2">
                        Photo :
                      </label>
                    </div>
                    <div className=" flex gap-2 ">
                      <img
                        src={selectedRequest.captainInfo.profilePhoto.url}
                        className=" w-50 h-30 rounded-lg"
                      />
                    </div>
                  </div>
                </div>
                <div className="md:w-[48%]">
                  <h2 className="text-lg font-semibold mb-3 mt-3 mr-3">
                    Ambulances Information :--
                  </h2>
                  <div className="flex items-center mb-2">
                    <div className=" flex items-center gap-1">
                      <PiAmbulanceLight className="text-base" />
                      <label className="text-base flex items-center font-semibold px-2">
                        Enter Ambulances Type :
                      </label>
                    </div>
                    <p className=" font-light ">
                      <span>
                        {
                          selectedRequest.captainInfo.ambulancesInfo
                            .ambulancesType
                        }
                      </span>
                    </p>
                  </div>

                  <div className="flex items-center flex-wrap mb-2 ">
                    <div className=" flex items-center gap-1">
                      <PiAmbulanceLight className="text-base" />
                      <label className="text-base flex items-center font-semibold px-2">
                        Facilities :
                      </label>
                    </div>
                    <div className=" flex gap-1">
                      {selectedRequest.captainInfo.ambulancesInfo.facilities
                        .length !== 0 &&
                        selectedRequest.captainInfo.ambulancesInfo.facilities.map(
                          (data) => (
                            <p className="text-sm font-light">{data},</p>
                          )
                        )}
                    </div>
                  </div>

                  <div className="flex items-center mb-2">
                    <div className=" flex items-center gap-1">
                      <PiAmbulanceLight className="text-base" />
                      <label className="text-base flex items-center font-semibold px-2">
                        Enter Ambulances Vehicle Name
                      </label>
                    </div>
                    <p className=" font-light ">
                      <span>
                        {
                          selectedRequest.captainInfo.ambulancesInfo
                            .ambulancesVehicleName
                        }
                      </span>
                    </p>
                  </div>

                  <div className="flex items-center mb-2">
                    <div className=" flex items-center gap-1">
                      <PiAmbulanceLight className="text-base" />
                      <label className="text-base flex items-center font-semibold px-2">
                        Enter Ambulances Plate Number :
                      </label>
                    </div>
                    <p className=" font-light ">
                      <span>
                        {
                          selectedRequest.captainInfo.ambulancesInfo
                            .ambulancesNumberPlate
                        }
                      </span>
                    </p>
                  </div>
                  <div className="flex items-center mb-2">
                    <div className=" flex items-center gap-1">
                      <LuUpload className="text-base" />
                      <label className="text-base flex items-center font-semibold px-2">
                        Upload Ambulances Photos :
                      </label>
                    </div>
                    <div className=" flex gap-2 ">
                      {selectedRequest.captainInfo.ambulancesInfo
                        .ambulancesPhotos.length !== 0 &&
                        selectedRequest.captainInfo.ambulancesInfo.ambulancesPhotos.map(
                          (data) => (
                            <img
                              src={data.url}
                              className=" w-50 h-30 rounded-lg"
                            />
                          )
                        )}
                    </div>
                  </div>
                  <div className="flex items-center mb-2">
                    <div className=" flex items-center gap-1">
                      <IoPricetagOutline className="text-base" />
                      <label className="text-base flex items-center font-semibold px-2">
                        Price Per Kilometer :
                      </label>
                    </div>
                    <p className=" font-light ">
                      <span>{selectedRequest.captainInfo.pricePerKm}</span>
                    </p>
                  </div>
                </div>
              </div>
              <button
                className="w-full p-3 mt-3 mb-3 rounded-lg font-tertiary cursor-pointer text-white font-bold bg-green-400"
                onClick={handleToAccept}
              >
                Accept
              </button>
              <button
                className="w-full p-3 mt-3 mb-3 rounded-lg font-tertiary cursor-pointer text-white font-bold button-color"
                onClick={handleToReject}
              >
                Reject
              </button>
            </div>
          </div>
        )}
      </div>
    </>
  );
}

export default RequestFullInfo;

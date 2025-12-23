import React from "react";
import { IoClose } from "react-icons/io5";
import SummaryForRequest from "./SummaryForRequest";
import { useSelector } from "react-redux";
import RequestFullInfo from "./RequestFullInfo";
function AllRequestCaptainList({ handleCloseInfo }) {
  const { allRequestDetails } = useSelector((state) => state.admin);
  const [selectedRequest, setSelectedRequest] = React.useState(null);
  const [isInfoShow, setIsInfoShow] = React.useState(false);
  const handleShowFullRequestInfo = (data) => {
    setIsInfoShow(true);
    setSelectedRequest(data);
  };
  const handleCloseFullRequestInfo = () => {
    setIsInfoShow(false);
    setSelectedRequest(null);
  };

  return (
    <div className="h-full w-full flex flex-col justify-center">
      <div
        className={`flex items-center justify-between p-3 ${
          isInfoShow ? "justify-end" : "justify-between"
        }`}
      >
        <h2
          className={`${
            isInfoShow ? "hidden" : "font-bold text-2xl text-center "
          }`}
        >
          All Request For Captain
        </h2>
        <IoClose
          className=" text-3xl cursor-pointer"
          onClick={handleCloseInfo}
        />
      </div>
      <div
        className={`${
          isInfoShow
            ? " h-0 overflow-hidden"
            : "h-full animation w-full p-3 flex flex-col overflow-x-hidden hiddenScrollber items-center font-secondary"
        }`}
      >
        {allRequestDetails.length !== 0 &&
          allRequestDetails.map((data) => (
            <SummaryForRequest
              data={data}
              key={data._id}
              handleShowFullRequestInfo={handleShowFullRequestInfo}
            />
          ))}
      </div>
      <RequestFullInfo
        selectedRequest={selectedRequest}
        handleCloseFullRequestInfo={handleCloseFullRequestInfo}
        isInfoShow={isInfoShow}
      />
    </div>
  );
}

export default AllRequestCaptainList;

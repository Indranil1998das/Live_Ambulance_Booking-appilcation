import React from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import AllBookingList from "./AllBookingList";
import AllCaptainsList from "./AllCaptainsList";
import AllUsersList from "./AllUsersList";
import AllRequestCaptainList from "./AllRequestCaptainList";
import AllChargesUpdate from "./AllChargesUpdate";
function Information({
  isBookingInfo,
  isCaptainsInfo,
  isUsersInfo,
  isRequest,
  isMyAccount,
  isAllChargesUpdate,
  handleCloseInfo,
}) {
  const InfoRef = React.useRef(null);
  useGSAP(
    function () {
      if (
        isBookingInfo ||
        isCaptainsInfo ||
        isUsersInfo ||
        isRequest ||
        // isMyAccount ||
        isAllChargesUpdate
      ) {
        gsap.to(InfoRef.current, {
          height: "100%",
        });
      } else {
        gsap.to(InfoRef.current, {
          height: 0,
        });
      }
    },
    [
      isBookingInfo,
      isCaptainsInfo,
      isMyAccount,
      isRequest,
      isUsersInfo,
      isAllChargesUpdate,
    ]
  );

  return (
    <>
      <div
        className="absolute  bottom-0 h-0 overflow-hidden w-full flex  items-center justify-center background-image bg-white"
        ref={InfoRef}
      >
        <div className="flex w-full h-full items-center justify-center bg-white/40 backdrop-blur-lg">
          <div className=" w-full h-full rounded-lg">
            {isBookingInfo && (
              <AllBookingList handleCloseInfo={handleCloseInfo} />
            )}
            {isCaptainsInfo && (
              <AllCaptainsList handleCloseInfo={handleCloseInfo} />
            )}
            {isRequest && (
              <AllRequestCaptainList handleCloseInfo={handleCloseInfo} />
            )}
            {isUsersInfo && <AllUsersList handleCloseInfo={handleCloseInfo} />}
            {isAllChargesUpdate && (
              <AllChargesUpdate handleCloseInfo={handleCloseInfo} />
            )}
          </div>
        </div>
      </div>
    </>
  );
}

export default Information;

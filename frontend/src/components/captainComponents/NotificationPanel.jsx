import React from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { IoClose } from "react-icons/io5";
import NotificationSummary from "./NotificationSummary";
import { useSelector } from "react-redux";
function NotificationPanel({
  isNotificationPanelOpen,
  toggleNotification,
  handleShowtheBookingInfo,
}) {
  const notificationRef = React.useRef(null);
  const { bookingNotification } = useSelector((state) => state.bookingInfo);
  useGSAP(
    function () {
      if (isNotificationPanelOpen) {
        gsap.to(notificationRef.current, {
          height: "60%",
        });
      } else {
        gsap.to(notificationRef.current, {
          height: 0,
        });
      }
    },
    [isNotificationPanelOpen]
  );
  return (
    <>
      <div
        className="h-0 w-full background-image absolute  bottom-0 overflow-hidden"
        ref={notificationRef}
      >
        <div className=" w-full h-full flex flex-col  items-center justify-center p-1 text-black   bg-white/40 backdrop-blur-lg">
          <div className=" w-full flex items-center justify-between text-xl pl-3 pr-3 pt-2">
            <h5 className=" font-semibold p-3 text-lg font-secondary">
              All Notification
            </h5>
            <IoClose
              className=" cursor-pointer hover:text-red-600"
              onClick={toggleNotification}
            />
          </div>
          <div className=" w-full h-full overflow-x-auto hiddenScrollber ml-1 mr-1 ">
            {bookingNotification.length !== 0 &&
              bookingNotification.map((Info) => (
                <NotificationSummary
                  Info={Info}
                  handleShowtheBookingInfo={handleShowtheBookingInfo}
                  key={Info._id}
                />
              ))}
          </div>
        </div>
      </div>
    </>
  );
}

export default React.memo(NotificationPanel);

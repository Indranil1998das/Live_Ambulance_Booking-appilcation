import React from "react";
import { LiaRupeeSignSolid } from "react-icons/lia";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
function BookingCompletPanel({
  isCompletYourbooking,
  handleCompletBookingPanelClose,
}) {
  const bookingCompletRef = React.useRef();

  useGSAP(
    function () {
      if (isCompletYourbooking) {
        gsap.to(bookingCompletRef.current, {
          height: "100%",
        });
      } else {
        gsap.to(bookingCompletRef.current, {
          height: 0,
        });
      }
    },
    [isCompletYourbooking]
  );
  return (
    <div
      className=" w-full h-0 absolute  bottom-0 bg-white/25 flex items-center justify-center overflow-hidden"
      ref={bookingCompletRef}
    >
      <div className=" w-[90%]  sm:w-[50%] h-[50%] bg-[#f9dae1f0] rounded-md flex  flex-col items-center justify-center">
        <img src="success.png" className=" w-[10vmin] h-[10vmin]" />
        <p className=" font-bold text-2xl">Booking Completed</p>
        <p className=" flex items-center  justify-center font-semibold text-xl">
          <LiaRupeeSignSolid /> 300
        </p>
        <button
          className=" mt-5  button-color  text-white w-[60%] p-2 rounded-md font-bold  text-lg cursor-pointer"
          onClick={handleCompletBookingPanelClose}
        >
          Ok
        </button>
      </div>
    </div>
  );
}

export default BookingCompletPanel;

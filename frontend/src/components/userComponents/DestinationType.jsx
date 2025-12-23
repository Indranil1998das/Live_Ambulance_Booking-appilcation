import React from "react";

function DestinationType({ isDestinationPanelOpen, handleSetDestination }) {
  return (
    <>
      <div
        className={`${
          isDestinationPanelOpen
            ? "h-[80vh] w-full flex flex-col items-center py-1 text-black "
            : "  hidden"
        }`}
      >
        <div className=" w-full  h-full flex flex-col items-center gap-3 ">
          <div className=" px-1 font-secondary w-full">
            <img
              src="destionationType.jpg"
              alt="LocationImage"
              className=" w-full h-[70vmin] sm:h-[40vmin]  lg:h-[50vmin] rounded-lg object-bottom "
            />
          </div>

          <div className=" w-full p-2 mb-1 flex flex-col items-center gap-4 font-tertiary">
            <button
              className="w-full py-5 font-bold  text-xl  button-color rounded-sm  text-white cursor-pointer  shadow-md transition duration-300"
              onClick={() => handleSetDestination("Hospital")}
            >
              I want to go to the hospital.
            </button>
            <button
              className="w-full py-5 font-bold text-xl  rounded-sm button-color cursor-pointer text-white shadow-md transition duration-300"
              onClick={() => handleSetDestination("Home")}
            >
              I want to go home.
            </button>
          </div>
        </div>
      </div>
    </>
  );
}

export default DestinationType;

import React from "react";
function Loader() {
  return (
    <div className=" h-full w-full background-image">
      <div className="h-full w-full bg-white/40 backdrop-blur-lg flex items-center justify-center">
        <span className="loader"></span>
      </div>
    </div>
  );
}

export default Loader;

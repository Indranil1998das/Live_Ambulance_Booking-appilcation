import React from "react";

function NotFound() {
  return (
    <>
      <div className=" h-screen w-screen background-image ">
        <div className=" h-full w-full bg-white/40 backdrop-blur-md flex flex-col items-center justify-center">
          <p className=" font-bold text-5xl">404 - Page Not Found</p>
          <p className=" font-bold text-3xl">
            Oops! The page you are looking for does not exist.
          </p>
        </div>
      </div>
    </>
  );
}

export default NotFound;

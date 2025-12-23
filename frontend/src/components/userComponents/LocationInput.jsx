import React from "react";
import { IoClose } from "react-icons/io5";
function LocationInput({
  title,
  icon,
  placeholder,
  value,
  onChange,
  onClean,
  isHidden,
}) {
  return (
    <div className={`${isHidden ? " hidden" : "w-full mb-1"}`}>
      <div className="flex items-center mb-1 ">
        {icon}
        <h4 className=" font-semibold text-lg md:text-xl ">{title}</h4>
      </div>
      <div className="w-full flex items-center font-secondary px-2">
        <input
          type="text"
          placeholder={placeholder}
          required
          className="w-full py-3 px-4 rounded-lg text-base bg-black/10 focus:outline-none focus:ring-2 focus:ring-red-500 transition-all duration-300"
          value={value}
          onChange={onChange}
          autoFocus
        />
        {value && (
          <IoClose
            className="absolute right-7 z-50  bg-white rounded-full  text-gray-600 text-2xl cursor-pointer hover:text-red-500 transition-all duration-300"
            onClick={onClean}
          />
        )}
      </div>
    </div>
  );
}

export default LocationInput;

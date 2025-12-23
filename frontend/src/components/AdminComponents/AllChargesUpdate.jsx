import React from "react";
import { IoClose } from "react-icons/io5";
import { createFinance } from "../../all_slices/adminSlices";
import { useDispatch } from "react-redux";
function AllChargesUpdate({ handleCloseInfo }) {
  const Dispatch = useDispatch();
  const indianStates = [
    "Andhra Pradesh",
    "Arunachal Pradesh",
    "Assam",
    "Bihar",
    "Chhattisgarh",
    "Goa",
    "Gujarat",
    "Haryana",
    "Himachal Pradesh",
    "Jharkhand",
    "Karnataka",
    "Kerala",
    "Madhya Pradesh",
    "Maharashtra",
    "Manipur",
    "Meghalaya",
    "Mizoram",
    "Nagaland",
    "Odisha",
    "Punjab",
    "Rajasthan",
    "Sikkim",
    "Tamil Nadu",
    "Telangana",
    "Tripura",
    "Uttar Pradesh",
    "Uttarakhand",
    "West Bengal",
  ];
  const [platformCharge, setPlatfromCharge] = React.useState(0);
  const [tex, setTex] = React.useState(0);
  const [state, setState] = React.useState("");
  const handelSubmit = () => {
    if (
      platformCharge.toString() !== 0 &&
      tex.toString() !== 0 &&
      state.length !== 0
    ) {
      Dispatch(
        createFinance({
          platformCharge: platformCharge,
          tex: tex,
          state: state,
        })
      );
    }
  };

  return (
    <div className="h-full w-full flex flex-col justify-center bg-white/45">
      <div className="flex items-center justify-between p-3">
        <h2 className="font-bold text-2xl text-center">All Charges Update</h2>
        <IoClose
          className=" text-3xl cursor-pointer"
          onClick={handleCloseInfo}
        />
      </div>
      <div className=" h-full w-full flex flex-col items-center justify-center gap-3">
        <div className="  w-[90%] flex items-center gap-2 justify-center">
          <span className=" text-lg font-semibold">Platform Charge: </span>
          <input
            type="number"
            autoFocus
            className=" p-2 bg-red-400/15 rounded-md w-[80%]"
            value={platformCharge}
            onChange={(e) => setPlatfromCharge(e.target.value)}
          />
          <span> %</span>
        </div>
        <span className=" w-[90%]  flex justify-center font-light">
          Note : The Platform Charge is the cut that the platform takes from
          each booking. It helps to earn revenue and cover operational costs.
          <br />
          How It Works: Platform Earnings = Total Fare × Platform Charge;
          Platform Earnings=Total Fare×Platform Charge
        </span>
        <div className="  w-[90%] flex items-center gap-2 justify-center">
          <span className=" text-lg font-semibold">Tex: </span>
          <input
            type="number"
            className=" p-2 bg-red-400/15 rounded-md w-[80%]"
            value={tex}
            onChange={(e) => setTex(e.target.value)}
          />
          <span> %</span>
        </div>
        <div className="  w-[90%] flex items-center gap-2 justify-center">
          <span className=" text-lg font-semibold">State Name: </span>
          <select
            className=" p-2  bg-red-400/15 rounded-md w-[80%]"
            onChange={(e) => setState(e.target.value)}
            required
          >
            <option value="" defaultValue={""} disabled>
              Select State
            </option>
            {indianStates.map((i) => (
              <option value={i}>{i}</option>
            ))}
          </select>
        </div>
        <button
          className="p-3 rounded-md button-color  font-bold text-lg text-white cursor-pointer hover:bg-red-800 duration-500"
          onClick={handelSubmit}
        >
          Submit
        </button>
      </div>
    </div>
  );
}

export default AllChargesUpdate;

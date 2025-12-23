import React from "react";
import { FiEye } from "react-icons/fi";
import { FiEyeOff } from "react-icons/fi";
import { AiOutlineMail } from "react-icons/ai";
import { MdDriveFileRenameOutline } from "react-icons/md";
import { MdOutlinePassword } from "react-icons/md";
import { TbLicense } from "react-icons/tb";
import { LuUpload } from "react-icons/lu";
import { PiAmbulanceLight } from "react-icons/pi";
import { IoPricetagOutline } from "react-icons/io5";
import { MdOutlinePhoneEnabled } from "react-icons/md";
import { AiTwotoneBank } from "react-icons/ai";
import { useSelector, useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import {
  handlePostCaptaindataToCheckAPI,
  handleErrorResetAndSuccess,
} from "../all_slices/userSlice";
import Loader from "../components/Loader";
import Swal from "sweetalert2";
import { io } from "socket.io-client";
import AlertForSignUpTime from "../components/captainComponents/AlertForSignUpTime";
function CaptainSignUpPage() {
  const Dispatch = useDispatch();
  const Navigate = useNavigate();
  const {
    loadingStatus,
    Success,
    errorstatusMessage,
    statusMessage,
    userInfo,
    captainSignUpInfo,
    authStatus,
  } = useSelector((state) => state.userAllInfo);
  const [formData, setFormData] = React.useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    confirmPassword: "",
    phoneNumber: "",
    profilePhoto: "",
    licenseNumber: "",
    licensePhoto: [],
    adharCardNumber: "",
    adharCardPhoto: [],
    bankAccountNumber: "",
    bankIFSCcode: "",
    ambulancesType: "",
    ambulancesVehicleName: "",
    ambulancesPhotos: [],
    ambulancesNumberPlate: "",
    facilities: [],
    pricePerKm: 0,
  });
  const [socket, setSocket] = React.useState();
  const unCheckRef = React.useRef(null);
  const [isOpenAlert, setIsOpenAlert] = React.useState(true);
  const [isSelectedAllFaclities, setIsSelectedAllFaclities] =
    React.useState(false);
  const [hiddenPassword, setHiddenPassword] = React.useState(false);
  const [hiddenConfirmPassword, setHiddenConfirmPassword] =
    React.useState(false);
  const handleHiddenPassword = () => {
    setHiddenPassword(!hiddenPassword);
  };
  const handleHiddenConfirmPassword = () => {
    setHiddenConfirmPassword(!hiddenConfirmPassword);
  };
  const handleCloseAlert = () => {
    setIsOpenAlert(false);
  };
  React.useEffect(() => {
    if (errorstatusMessage) {
      Swal.fire({
        icon: "error",
        title: "Oops...",
        iconColor: "red",
        confirmButtonColor: "red",
        text: errorstatusMessage,
      });
      Dispatch(handleErrorResetAndSuccess());
    }
    if (Success) {
      Swal.fire({
        icon: "success",
        iconColor: "red",
        confirmButtonColor: "red",
        text: statusMessage,
      });
      socket?.emit("requestForCaptainSignUpToAdmin", captainSignUpInfo);
      Dispatch(handleErrorResetAndSuccess());
    }
    if (authStatus) {
      if (userInfo.role === "User") {
        Navigate("/home");
      }
      if (userInfo.role === "Captain") {
        Navigate("/captain/home");
      }
      if (userInfo.role === "Admin") {
        Navigate("/admin/home");
      }
    }
    setFormData({
      firstName: "",
      lastName: "",
      email: "",
      password: "",
      confirmPassword: "",
      phoneNumber: "",
      profilePhoto: "",
      licenseNumber: "",
      licensePhoto: [],
      adharCardNumber: "",
      adharCardPhoto: [],
      bankAccountNumber: "",
      bankIFSCcode: "",
      ambulancesType: "",
      ambulancesVehicleName: "",
      ambulancesPhotos: [],
      ambulancesNumberPlate: "",
      facilities: [],
      pricePerKm: 0,
    });
    handleUncheck();
  }, [Success, errorstatusMessage, userInfo, authStatus]);

  React.useEffect(() => {
    const newSocket = io(import.meta.env.VITE_BACKEND_SERVER, {
      reconnection: true,
      reconnectionAttempts: Infinity,
      reconnectionDelay: 3000,
      pingInterval: 25000,
      pingTimeout: 60000,
    });
    setSocket(newSocket);
  }, []);
  React.useEffect(() => {
    if (!socket) return;
    socket.emit("tempConnection");
    return () => {
      socket.close();
    };
  }, [socket]);

  const facilitiesNames = [
    "Air conditioner",
    "Stretcher",
    "Oxygen Support",
    "First Aid Kit",
    "Blood Pressure Monitor",
    "Ventilator",
    "Defibrillator",
    "Cardiac Monitor",
    "IV Drips",
    "Patient Monitor",
    "Portable X-ray",
    "Ultrasound",
    "Syringe Pump",
    "Infusion Pump",
    "Incubator",
    "Neonatal Ventilator",
    "CPAP Machine",
    "Temperature Control",
  ];

  const handleUncheck = () => {
    if (unCheckRef.current) {
      unCheckRef.current.checked = false;
      setIsSelectedAllFaclities(false);
    }
  };
  const handleInputChange = (e) => {
    let { name, value, files } = e.target;
    if (name === "profilePhoto" && files.length) {
      const reader = new FileReader();
      reader.onload = () =>
        setFormData((prev) => ({ ...prev, profilePhoto: reader.result }));
      reader.readAsDataURL(files[0]);
    } else if (name === "licensePhoto") {
      if (!files.length) return;
      if (files.length > 2) {
        Swal.fire({
          icon: "info",
          title: "Oops...",
          iconColor: "red",
          confirmButtonColor: "red",
          text: "You can upload only 2 Photo.",
        });
        setFormData((prev) => ({
          ...prev,
          licensePhoto: [],
        }));
        value = "";
        return;
      }
      const newPhotos = [];
      for (let i = 0; i < files.length; i++) {
        const reader = new FileReader();
        reader.onload = () => {
          newPhotos.push(reader.result);
          if (newPhotos.length === files.length) {
            setFormData((prev) => ({
              ...prev,
              licensePhoto: [...prev.licensePhoto, ...newPhotos],
            }));
          }
        };
        reader.readAsDataURL(files[i]);
      }
    } else if (name === "adharCardPhoto") {
      if (!files.length) return;
      if (files.length > 2) {
        Swal.fire({
          icon: "info",
          title: "Oops...",
          iconColor: "red",
          confirmButtonColor: "red",
          text: "You can upload only 2 Photo.",
        });
        setFormData((prev) => ({
          ...prev,
          licensePhoto: [],
        }));
        value = "";
        return;
      }
      const newPhotos = [];
      for (let i = 0; i < files.length; i++) {
        const reader = new FileReader();
        reader.onload = () => {
          newPhotos.push(reader.result);
          if (newPhotos.length === files.length) {
            setFormData((prev) => ({
              ...prev,
              adharCardPhoto: [...prev.adharCardPhoto, ...newPhotos],
            }));
          }
        };
        reader.readAsDataURL(files[i]);
      }
    } else if (name === "ambulancesPhotos" && files.length) {
      if (!files.length) return;
      if (files.length > 2) {
        Swal.fire({
          icon: "info",
          title: "Oops...",
          iconColor: "red",
          confirmButtonColor: "red",
          text: "You can upload only 2 Photo.",
        });
        setFormData((prev) => ({
          ...prev,
          licensePhoto: [],
        }));
        value = "";
        return;
      }
      const newPhotos = [];
      for (let i = 0; i < files.length; i++) {
        const reader = new FileReader();
        reader.onload = () => {
          newPhotos.push(reader.result);
          if (newPhotos.length === files.length) {
            setFormData((prev) => ({
              ...prev,
              ambulancesPhotos: [...prev.ambulancesPhotos, ...newPhotos],
            }));
          }
        };
        reader.readAsDataURL(files[i]);
      }
    } else if (name === "facilities") {
      handleUncheck();
      if (!formData.facilities.includes(value)) {
        setFormData((prev) => ({
          ...prev,
          [name]: [...formData.facilities, value],
        }));
      }
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
  };

  const handleRemoveFacillitie = (e) => {
    const { innerText } = e.target;
    const data = formData.facilities.filter((i) => i !== innerText);
    setFormData((prev) => ({ ...prev, facilities: data }));
  };
  const handleSignUpSubmit = (e) => {
    e.preventDefault();
    Dispatch(handlePostCaptaindataToCheckAPI(formData));
  };

  React.useEffect(() => {
    if (isSelectedAllFaclities) {
      if (formData.facilities.length < 3) {
        Swal.fire({
          icon: "error",
          title: "Oops...",
          iconColor: "red",
          confirmButtonColor: "red",
          text: "Minimum Choose 3 Facilities",
        });
        setFormData((prev) => ({ ...prev, ambulancesType: "" }));
        handleUncheck();
      } else {
        if (formData.facilities.length <= 4) {
          setFormData((prev) => ({
            ...prev,
            ambulancesType: "Basic Life Support (BLS) Ambulance",
          }));
        } else if (formData.facilities.length > 4) {
          setFormData((prev) => ({
            ...prev,
            ambulancesType: "Advanced Life Support (ALS) Ambulance",
          }));
        }
      }
    }
  }, [isSelectedAllFaclities]);

  return (
    <>
      {loadingStatus ? (
        <Loader />
      ) : (
        <>
          <div className=" h-full background-image w-full ">
            <div className="p-2 bg-white/40 backdrop-blur-lg h-full  w-full text-black overflow-x-auto hiddenScrollber  ">
              <div className="w-full mb-20">
                <div className="flex flex-col items-center justify-center m-3">
                  <img
                    src="LOGO.png"
                    className="w-[20vmin] logoStyle "
                    alt="logo.png"
                  />
                  <h1 className="title-color mt-2 font-bold font-primary  text-center text-sm  sm:text-lg md:text-xl ">
                    ---ABS---
                  </h1>
                </div>
                <div>
                  <h2 className="text-base font-secondary font-bold md:text-lg text-center">
                    Register Of Coptain Information
                  </h2>
                </div>
                <div className="w-full  flex flex-col justify-between p-2 sm:p-0 h-full">
                  <div className="m-3">
                    <form onSubmit={handleSignUpSubmit}>
                      <div className="md:flex flex-row  font-secondary  items-center  justify-center gap-6">
                        <div className="md:w-[48%] ">
                          <h2 className="text-lg font-semibold md-3 md:mb-3 mt-3 mr-3">
                            Parsonal Information :
                          </h2>
                          <div className="flex items-center mb-2">
                            <MdDriveFileRenameOutline className="text-base" />
                            <label className="text-base flex items-center font-semibold px-2 ">
                              Name
                            </label>
                          </div>
                          <div className="w-full flex items-center  justify-between mb-2 ">
                            <input
                              required
                              name="firstName"
                              type="text"
                              value={formData.firstName}
                              placeholder="firstName"
                              className="bg-[#eeeeee] w-[60%]   py-2 px-3 rounded-lg text-base"
                              onChange={handleInputChange}
                              autoFocus
                            />
                            <input
                              type="text"
                              required
                              value={formData.lastName}
                              name="lastName"
                              placeholder="lastName"
                              className="bg-[#eeeeee]  w-[30%] py-2 px-3 rounded-lg text-base  "
                              onChange={handleInputChange}
                            />
                          </div>
                          <div className="flex items-center mb-2">
                            <AiOutlineMail className="text-base " />
                            <label className="text-base flex items-center font-semibold px-2">
                              Email Id
                            </label>
                          </div>
                          <input
                            required
                            name="email"
                            type="email"
                            value={formData.email}
                            placeholder="email@example.com"
                            className="bg-[#eeeeee]  w-full  py-2 px-3 mb-2 rounded-lg text-base  "
                            onChange={handleInputChange}
                          />
                          <div className="flex items-center mb-2">
                            <MdOutlinePassword className="text-base" />
                            <label className="text-base flex items-center font-semibold px-2">
                              Enter Password
                            </label>
                          </div>
                          <div className=" flex items-center  gap-2">
                            <input
                              required
                              name="password"
                              value={formData.password}
                              type={hiddenPassword ? "text" : "password"}
                              placeholder="password"
                              className="bg-[#eeeeee]  w-full  py-2 px-3 rounded-lg mb-2 text-base  "
                              onChange={handleInputChange}
                            />
                            {hiddenPassword ? (
                              <FiEyeOff
                                className="text-2xl  cursor-pointer"
                                onClick={handleHiddenPassword}
                              />
                            ) : (
                              <FiEye
                                className="text-2xl  cursor-pointer"
                                onClick={handleHiddenPassword}
                              />
                            )}
                          </div>
                          <div className="flex items-center mb-2">
                            <MdOutlinePassword className="text-base" />
                            <label className="text-base flex items-center font-semibold px-2">
                              Enter Confirm Password
                            </label>
                          </div>
                          <div className=" flex items-center  gap-2">
                            <input
                              name="confirmPassword"
                              required
                              value={formData.confirmPassword}
                              type={hiddenConfirmPassword ? "text" : "password"}
                              placeholder="confirm Password"
                              className="bg-[#eeeeee]  w-full  py-2 px-3 rounded-lg mb-2 text-base  "
                              onChange={handleInputChange}
                            />
                            {hiddenConfirmPassword ? (
                              <FiEyeOff
                                className="text-2xl cursor-pointer "
                                onClick={handleHiddenConfirmPassword}
                              />
                            ) : (
                              <FiEye
                                className="text-2xl  cursor-pointer"
                                onClick={handleHiddenConfirmPassword}
                              />
                            )}
                          </div>
                          <div className="flex items-center mb-2">
                            <MdOutlinePhoneEnabled className="text-base " />
                            <label className="text-base flex items-center font-semibold px-2">
                              Phone Number
                            </label>
                          </div>
                          <input
                            required
                            name="phoneNumber"
                            type="number"
                            value={formData.phoneNumber}
                            placeholder="Enter 10 digit Phone Number"
                            className="bg-[#eeeeee]  w-full  py-2 px-3 mb-2 rounded-lg text-base  "
                            onChange={handleInputChange}
                          />
                          <div className="flex items-center mb-2">
                            <TbLicense className="text-base" />
                            <label className="text-base flex items-center font-semibold px-2">
                              Enter License Number
                            </label>
                          </div>
                          <input
                            required
                            name="licenseNumber"
                            type="text"
                            value={formData.licenseNumber}
                            placeholder="License Number"
                            onChange={handleInputChange}
                            className="bg-[#eeeeee]  w-full  py-2 px-3 rounded-lg mb-2 text-base "
                          />
                          <div className="flex items-center mb-2">
                            <LuUpload className="text-base" />
                            <label className="text-base flex items-center font-semibold px-2">
                              Upload License Photo
                            </label>
                          </div>
                          <input
                            type="file"
                            name="licensePhoto"
                            accept="image/*"
                            multiple
                            placeholder="Upload Your Photo"
                            className=" bg-[#eeeeee]  w-full  py-2 px-3 rounded-lg mb-2 text-base   "
                            onChange={handleInputChange}
                          />
                          <div className="flex items-center mb-2">
                            <TbLicense className="text-base" />
                            <label className="text-base flex items-center font-semibold px-2">
                              Enter adharCard Number
                            </label>
                          </div>
                          <input
                            required
                            name="adharCardNumber"
                            type="text"
                            placeholder="AdharCard  Number"
                            className="bg-[#eeeeee]  w-full  py-2 px-3 rounded-lg mb-2 text-base"
                            onChange={handleInputChange}
                          />
                          <div className="flex items-center mb-2">
                            <LuUpload className="text-base" />
                            <label className="text-base flex items-center font-semibold px-2">
                              Upload AdharCard Photo
                            </label>
                          </div>
                          <input
                            type="file"
                            name="adharCardPhoto"
                            accept="image/*"
                            multiple
                            placeholder="Upload Your Photo"
                            className=" bg-[#eeeeee]  w-full  py-2 px-3 rounded-lg mb-2 text-base   "
                            onChange={handleInputChange}
                          />
                          <div className="flex items-center mb-2">
                            <LuUpload className="text-base" />
                            <label className="text-base flex items-center font-semibold px-2">
                              Upload Your Photo
                            </label>
                          </div>
                          <input
                            type="file"
                            name="profilePhoto"
                            accept="image/*"
                            placeholder="Upload Your Photo"
                            className=" bg-[#eeeeee]  w-full  py-2 px-3 rounded-lg mb-2 text-base "
                            onChange={handleInputChange}
                          />
                        </div>
                        <div className="md:w-[48%]">
                          <h2 className="text-lg font-semibold mb-3 mt-3 mr-3">
                            Ambulances Information :
                          </h2>
                          <div className="flex items-center mb-2">
                            <PiAmbulanceLight className="text-base" />
                            <label className="text-base flex items-center font-semibold px-2">
                              Enter Ambulances Vehicle Name
                            </label>
                          </div>
                          <input
                            required
                            name="ambulancesVehicleName"
                            type="text"
                            value={formData.ambulancesVehicleName}
                            placeholder="Ambulances Vehicle Name"
                            className="bg-[#eeeeee]  w-full  py-2 px-3 rounded-lg mb-2 text-base "
                            onChange={handleInputChange}
                          />
                          <div className="flex items-center mb-2">
                            <PiAmbulanceLight className="text-base" />
                            <label className="text-base flex items-center font-semibold px-2">
                              Enter Ambulances Plate Number
                            </label>
                          </div>
                          <input
                            required
                            name="ambulancesNumberPlate"
                            type="text"
                            value={formData.ambulancesNumberPlate}
                            placeholder="Ambulances Plate Number"
                            className="bg-[#eeeeee]  w-full  py-2 px-3 rounded-lg mb-2 text-base  "
                            onChange={handleInputChange}
                          />
                          <div className="flex items-center mb-2">
                            <PiAmbulanceLight className="text-base" />
                            <label className="text-base flex items-center font-semibold px-2">
                              Facilities
                            </label>
                          </div>
                          <select
                            name="facilities"
                            defaultValue=""
                            onChange={handleInputChange}
                            className="bg-[#eeeeee] w-full py-2 px-3 rounded-lg mb-2 text-base"
                          >
                            <option value="" disabled>
                              Select Facilities
                            </option>
                            {facilitiesNames.map((data, index) => (
                              <option value={data} key={index}>
                                {data}
                              </option>
                            ))}
                          </select>

                          <div className="  mb-2 rounded-lg  bg-[#eeeeee] flex flex-wrap gap-2   ">
                            {formData.facilities.map((data, index) => (
                              <p
                                className="w-auto m-1 hover:text-red-400 duration-300 cursor-pointer "
                                onClick={handleRemoveFacillitie}
                                key={index}
                              >
                                {data}
                              </p>
                            ))}
                          </div>
                          <div className=" flex  justify-end gap-1 items-center mb-2">
                            <label className="text-base flex items-center font-semibold px-2">
                              Facilities selection is complete
                            </label>
                            <input
                              type="checkbox"
                              ref={unCheckRef}
                              value={isSelectedAllFaclities}
                              onClick={(e) =>
                                setIsSelectedAllFaclities(e.target.checked)
                              }
                            />
                          </div>
                          {isSelectedAllFaclities && (
                            <>
                              <div className="flex items-center mb-2">
                                <PiAmbulanceLight className="text-base" />
                                <label className="text-base flex items-center font-semibold px-2">
                                  Enter Ambulances Type
                                </label>
                              </div>
                              <p className=" bg-[#eeeeee]  w-full  py-2 px-3 rounded-lg mb-2 text-base ">
                                {formData.ambulancesType}
                              </p>
                            </>
                          )}
                          <div className="flex items-center mb-2">
                            <LuUpload className="text-base" />
                            <label className="text-base flex items-center font-semibold px-2">
                              Upload Ambulances Photos
                            </label>
                          </div>
                          <input
                            type="file"
                            name="ambulancesPhotos"
                            accept="image/*"
                            multiple
                            placeholder="Upload Your Photo"
                            className=" bg-[#eeeeee]  w-full  py-2 px-3 rounded-lg mb-2 text-base "
                            onChange={handleInputChange}
                          />
                          <div className="flex items-center mb-2">
                            <IoPricetagOutline className="text-base" />
                            <label className="text-base flex items-center font-semibold px-2">
                              Price Per Kilometer
                            </label>
                          </div>
                          <input
                            required
                            name="pricePerKm"
                            type="number"
                            value={formData.pricePerKm}
                            placeholder="00"
                            className="bg-[#eeeeee]  w-full  py-2 px-3 rounded-lg mb-2 text-base "
                            onChange={handleInputChange}
                          />
                          <h2 className="text-lg font-semibold mb-3 mt-3 mr-3">
                            Bank Information :
                          </h2>
                          <div className="flex items-center mb-2">
                            <AiTwotoneBank className="text-base" />
                            <label className="text-base flex items-center font-semibold px-2">
                              Account Number:
                            </label>
                          </div>
                          <input
                            required
                            name="bankAccountNumber"
                            type="number"
                            value={formData.bankAccountNumber}
                            placeholder="Enter account Number"
                            className="bg-[#eeeeee]  w-full  py-2 px-3 rounded-lg mb-2 text-base "
                            onChange={handleInputChange}
                          />
                          <div className="flex items-center mb-2">
                            <AiTwotoneBank className="text-base" />
                            <label className="text-base flex items-center font-semibold px-2">
                              IFSC Code
                            </label>
                          </div>
                          <input
                            required
                            name="bankIFSCcode"
                            type="text"
                            value={formData.bankIFSCcode}
                            placeholder="Enter IFSC code "
                            className="bg-[#eeeeee]  w-full  py-2 px-3 rounded-lg mb-2 text-base "
                            onChange={handleInputChange}
                          />
                        </div>
                      </div>
                      <button
                        className="w-full p-3 mt-3 mb-3 rounded-lg font-tertiary cursor-pointer text-white font-bold button-color"
                        type="submit"
                      >
                        Send To Check Your Account
                      </button>
                    </form>
                  </div>
                </div>
              </div>
            </div>
          </div>
          {isOpenAlert && (
            <AlertForSignUpTime handleCloseAlert={handleCloseAlert} />
          )}
        </>
      )}
    </>
  );
}

export default CaptainSignUpPage;

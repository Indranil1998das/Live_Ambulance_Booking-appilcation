import { configureStore as createStore } from "@reduxjs/toolkit";
import userReducer from "../all_slices/userSlice";
import locationReducer from "../all_slices/locationSlices";
import BookingReducer from "../all_slices/bookingSlices";
import AdminReducer from "../all_slices/adminSlices";

const rootStore = createStore({
  reducer: {
    admin: AdminReducer,
    userAllInfo: userReducer,
    locationInfo: locationReducer,
    bookingInfo: BookingReducer,
  },
});

export default rootStore;

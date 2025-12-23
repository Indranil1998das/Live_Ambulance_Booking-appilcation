import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
const initialState = {
  loadingStatus: false,
  statusMessageBooking: null,
  Success: null,
  bookingDetails: null,
  captainDeteils: null,
  confirmBookingDetails: null,
  bookingNotification: [],
  error: null,
};

export const createBooking = createAsyncThunk(
  "CREATE_BOOKING",
  async (args, { rejectWithValue }) => {
    try {
      const config = {
        headers: {
          "Content-Type": "application/json",
        },
      };
      let { data } = await axios.post(
        "/api/v1/booking/create",
        {
          captainId: args.selectedCaptainId,
          captainName: args.selectedCaptainName,
          captainPhoneNumber: args.selectedCaptainPhoneNumber,
          pickup: args.pickup,
          pickupCoordinate: args.pickupCoordinate,
          destination: args.destination,
          destinationCoordinate: args.destinationCoordinate,
          fare: args.fare,
        },
        config
      );
      return data;
    } catch (err) {
      return rejectWithValue(err.response.data.message);
    }
  }
);

export const getPendingBooking = createAsyncThunk(
  "PENDING_BOOKING_INFO_USER",
  async (args, { rejectWithValue }) => {
    try {
      let { data } = await axios.get("/api/v1/booking/pending");
      return data;
    } catch (err) {
      return rejectWithValue(err.response.data.message);
    }
  }
);

export const getAllPendingBooking = createAsyncThunk(
  "PENDING_BOOKING_INFO_CAPTAIN",
  async (args, { rejectWithValue }) => {
    try {
      let { data } = await axios.get("/api/v1/booking/pending/all");
      return data;
    } catch (err) {
      return rejectWithValue(err.response.data.message);
    }
  }
);

export const getAcceptedBooking = createAsyncThunk(
  "ACCEPTED_BOOKING_INFO_CAPTAIN",
  async (args, { rejectWithValue }) => {
    try {
      const { data } = await axios.get("/api/v1/booking/accepted/captain");
      return data;
    } catch (err) {
      return rejectWithValue(err.response.data.message);
    }
  }
);

export const getAcceptedBookingForUser = createAsyncThunk(
  "ACCEPTED_BOOKING",
  async (args, { rejectWithValue }) => {
    try {
      const { data } = await axios.get("/api/v1/booking/accepted");
      return data;
    } catch (err) {
      return rejectWithValue(err.response.data.message);
    }
  }
);

export const getBookingInfoForUser = createAsyncThunk(
  "ALL_BOOKING_INFO_USER",
  async (args, { rejectWithValue }) => {
    try {
      let { data } = await axios.get("/api/v1/user/booking/info");
      return data;
    } catch (err) {
      return rejectWithValue(err.response.data.message);
    }
  }
);

export const getBookingInfoForCaptain = createAsyncThunk(
  "ALL_BOOKING_INFO_CAPTAIN",
  async (args, { rejectWithValue }) => {
    try {
      let { data } = await axios.get("/api/v1/captain/booking/info");
      return data;
    } catch (err) {
      return rejectWithValue(err.response.data.message);
    }
  }
);

export const confirmBooking = createAsyncThunk(
  "CONFIRM_BOOKING_CAPTAIN",
  async (args, { rejectWithValue }) => {
    try {
      let { data } = await axios.put(
        `/api/v1/booking/confirm?bookingId=${args}`
      );
      return data;
    } catch (err) {
      return rejectWithValue(err.response.data.message);
    }
  }
);

export const completedBooking = createAsyncThunk(
  "COMPLETED_BOOKING",
  async (args, { rejectWithValue }) => {
    try {
      let { data } = await axios.put(
        `/api/v1/booking/completed?bookingId=${args}`
      );
      return data;
    } catch (err) {
      return rejectWithValue(err.response.data.message);
    }
  }
);

export const cancelBookingUser = createAsyncThunk(
  "CANCEL_BOOKING_INFO",
  async (args, { rejectWithValue }) => {
    try {
      let { data } = await axios.put(
        `/api/v1/booking/cancel/user?bookingId=${args}`
      );
      return data;
    } catch (err) {
      return rejectWithValue(err.response.data.message);
    }
  }
);

export const cancleBookingCaptain = createAsyncThunk(
  "CANCEL_BOOKING_INFO_CAPTAIN",
  async (args, { rejectWithValue }) => {
    try {
      let { data } = await axios.put(
        `/api/v1/booking/cancel/captain?bookingId=${args}`
      );
      return data;
    } catch (err) {
      return rejectWithValue(err.response.data.message);
    }
  }
);

export const bookingSlice = createSlice({
  name: "bookingSilce",
  initialState,
  extraReducers: (builder) => {
    builder
      .addCase(createBooking.pending, (state) => {
        state.loadingStatus = true;
      })
      .addCase(createBooking.fulfilled, (state, action) => {
        state.loadingStatus = false;
        state.Success = true;
        state.statusMessageBooking = "Successfully create Booking";
        state.bookingDetails = action.payload.bookingInfo;
      })
      .addCase(createBooking.rejected, (state, action) => {
        state.loadingStatus = true;
        state.Success = false;
        state.error = action.payload;
      })
      .addCase(getPendingBooking.pending, (state) => {
        state.loadingStatus = true;
      })
      .addCase(getPendingBooking.fulfilled, (state, action) => {
        state.loadingStatus = false;
        state.Success = true;
        state.bookingDetails = action.payload.data;
      })
      .addCase(getPendingBooking.rejected, (state, action) => {
        state.loadingStatus = true;
        state.Success = false;
        state.error = action.payload;
      })
      .addCase(getAcceptedBookingForUser.pending, (state) => {
        state.loadingStatus = true;
      })
      .addCase(getAcceptedBookingForUser.fulfilled, (state, action) => {
        state.loadingStatus = false;
        state.confirmBookingDetails = action.payload.data.bookingInfo;
        state.captainDeteils = action.payload.data.captainInfo;
      })
      .addCase(getAcceptedBookingForUser.rejected, (state, action) => {
        state.loadingStatus = true;
        state.error = action.payload;
      })
      .addCase(getAcceptedBooking.pending, (state) => {
        state.loadingStatus = true;
      })
      .addCase(getAcceptedBooking.fulfilled, (state, action) => {
        state.loadingStatus = false;
        state.confirmBookingDetails = action.payload.data;
      })
      .addCase(getAcceptedBooking.rejected, (state, action) => {
        state.loadingStatus = true;
        state.error = action.payload;
      })
      //
      .addCase(getAllPendingBooking.pending, (state) => {
        state.loadingStatus = true;
      })
      .addCase(getAllPendingBooking.fulfilled, (state, action) => {
        state.loadingStatus = false;
        state.Success = true;
        state.bookingNotification = action.payload.data;
      })
      .addCase(getAllPendingBooking.rejected, (state, action) => {
        state.loadingStatus = true;
        state.Success = false;
        state.error = action.payload;
      })
      //
      .addCase(confirmBooking.pending, (state) => {
        state.loadingStatus = true;
        state.bookingDetails = null;
        state.error = null;
      })
      .addCase(confirmBooking.fulfilled, (state, action) => {
        state.loadingStatus = false;
        state.Success = true;
        state.bookingDetails = null;
        state.confirmBookingDetails = action.payload.data;
      })
      .addCase(confirmBooking.rejected, (state, action) => {
        state.loadingStatus = true;
        state.Success = false;
        state.error = action.payload;
      })
      .addCase(cancelBookingUser.pending, (state) => {
        state.loadingStatus = true;
      })
      .addCase(cancelBookingUser.fulfilled, (state, action) => {
        state.loadingStatus = false;
        state.Success = true;
        state.bookingDetails = null;
      })
      .addCase(cancelBookingUser.rejected, (state, action) => {
        state.loadingStatus = true;
        state.Success = false;
        state.error = action.payload;
      })
      .addCase(cancleBookingCaptain.pending, (state) => {
        state.loadingStatus = true;
      })
      .addCase(cancleBookingCaptain.fulfilled, (state, action) => {
        state.loadingStatus = false;
        state.Success = true;
        state.bookingDetails = null;
      })
      .addCase(cancleBookingCaptain.rejected, (state, action) => {
        state.loadingStatus = true;
        state.Success = false;
        state.bookingDetails = null;
        state.error = action.payload;
      })
      .addCase(completedBooking.pending, (state) => {
        state.loadingStatus = true;
      })
      .addCase(completedBooking.fulfilled, (state, action) => {
        state.loadingStatus = false;
        state.Success = true;
        state.confirmBookingDetails = null;
      })
      .addCase(completedBooking.rejected, (state, action) => {
        state.loadingStatus = true;
        state.Success = false;
        state.error = action.payload;
      });
  },
  reducers: {
    handleErrorResetAndSuccress(state) {
      state.loadingStatus = false;
      state.Success = null;
      state.error = null;
      state.statusMessageBooking = "";
    },
    handleAddSendingInfoNotification(state, action) {
      state.bookingNotification = [
        ...state.bookingNotification,
        action.payload,
      ];
    },
    handleRemoveSendingInfoIntoNotification(state, action) {
      state.bookingNotification = state.bookingNotification.filter(
        (i) => i._id !== action.payload._id
      );
    },
    handleRemoveBookingInfoIntoBookingDetails(state, action) {
      if (state.bookingDetails !== null) {
        if (state.bookingDetails._id === action.payload._id) {
          state.bookingDetails = null;
        }
      }
    },
    handleAddBookingInfoIntoBookingDetails(state, action) {
      state.bookingDetails = action.payload;
    },
    handleAddConfirmBookingDetailsAndCpatainDetailes(state, action) {
      state.bookingDetails = null;
      state.captainDeteils = action.payload.captainInfo;
      state.confirmBookingDetails = action.payload.bookingInfo;
    },
    handleRemoveConfirmBookingDetailsAndCpatainDetailes(state) {
      state.confirmBookingDetails = null;
      state.captainDeteils = null;
    },
  },
});

export default bookingSlice.reducer;
export const {
  handleErrorResetAndSuccress,
  handleAddSendingInfoNotification,
  handleRemoveSendingInfoIntoNotification,
  handleRemoveBookingInfoIntoBookingDetails,
  handleAddBookingInfoIntoBookingDetails,
  handleAddConfirmBookingDetailsAndCpatainDetailes,
  handleAddCaptainInfo,
  handleRemoveConfirmBookingDetailsAndCpatainDetailes,
} = bookingSlice.actions;

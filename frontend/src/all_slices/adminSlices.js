import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios, { all } from "axios";
const initialState = {
  loadingStatus: false,
  allUsersDetails: [],
  allBookingDetails: [],
  updateStatus: null,
  todayBookingDetails: [],
  allCaptainsDetails: [],
  allRequestDetails: [],
  todayEarning: null,
  finance: null,
  error: null,
};

export const getAllUsersInfo = createAsyncThunk(
  "GET_ALL_USERS",
  async (args, { rejectWithValue }) => {
    try {
      let { data } = await axios.get("/api/v1/all/users-info");
      return data;
    } catch (err) {
      return rejectWithValue(err.response.data.message);
    }
  }
);

export const getAllCaptainsInfo = createAsyncThunk(
  "GET_ALL_CAPTAINS",
  async (args, { rejectWithValue }) => {
    try {
      let { data } = await axios.get("/api/v1/all/captains-info");
      return data;
    } catch (err) {
      return rejectWithValue(err.response.data.message);
    }
  }
);
export const getAllRequests = createAsyncThunk(
  "GET_ALL_REQUESTS",
  async (args, { rejectWithValue }) => {
    try {
      let { data } = await axios.get("/api/v1/requests/captains");
      return data;
    } catch (err) {
      return rejectWithValue(err.response.data.message);
    }
  }
);

export const updateCaptainStatus = createAsyncThunk(
  "UPDATE_CAPTAIN_STATUS",
  async (args, { rejectWithValue }) => {
    try {
      let { data } = await axios.put(
        `/api/v1/captain/request/status/${args.id}?status=${args.status}`
      );
      return data;
    } catch (err) {
      return rejectWithValue(err.response.data.message);
    }
  }
);

export const getAllBookingInfo = createAsyncThunk(
  "GET_ALL_BOOKING_INFO",
  async (args, { rejectWithValue }) => {
    try {
      let { data } = await axios.get("/api/v1/all/booking-info");
      return data;
    } catch (err) {
      return rejectWithValue(err.response.data.message);
    }
  }
);

export const getLast24HoursBooking = createAsyncThunk(
  "GET_24_HOURS_BOOKING",
  async (args, { rejectWithValue }) => {
    try {
      let { data } = await axios.get("/api/v1/last/24/booking-info");
      return data;
    } catch (err) {
      return rejectWithValue(err.response.data.message);
    }
  }
);

export const createFinance = createAsyncThunk(
  "CREATE_FINANCE",
  async (args, { rejectWithValue }) => {
    try {
      const config = {
        headers: {
          "Content-Type": "application/json",
        },
      };
      const { data } = await axios.post("/api/v1/update/charges", {
        platformCharge: args.platformCharge,
        tex: args.tex,
        state: args.state,
      });
      return data;
    } catch (err) {
      return rejectWithValue(err.response.data.message);
    }
  }
);

export const adminSlice = createSlice({
  name: "adminslice",
  initialState,
  extraReducers: (builder) => {
    builder
      .addCase(getAllUsersInfo.pending, (state) => {
        state.loadingStatus = true;
      })
      .addCase(getAllUsersInfo.fulfilled, (state, action) => {
        state.loadingStatus = false;
        state.allUsersDetails = action.payload.data;
      })
      .addCase(getAllUsersInfo.rejected, (state, action) => {
        state.loadingStatus = true;
        state.error = action.payload;
      })
      .addCase(getAllCaptainsInfo.pending, (state) => {
        state.loadingStatus = true;
      })
      .addCase(getAllCaptainsInfo.fulfilled, (state, action) => {
        state.loadingStatus = false;
        state.allCaptainsDetails = action.payload.data;
      })
      .addCase(getAllCaptainsInfo.rejected, (state, action) => {
        state.loadingStatus = true;
        state.error = action.payload;
      })
      .addCase(getAllBookingInfo.pending, (state) => {
        state.loadingStatus = true;
      })
      .addCase(getAllBookingInfo.fulfilled, (state, action) => {
        state.loadingStatus = false;
        state.allBookingDetails = action.payload.data;
      })
      .addCase(getAllBookingInfo.rejected, (state, action) => {
        state.loadingStatus = true;
        state.error = action.payload;
      })
      .addCase(getAllRequests.pending, (state) => {
        state.loadingStatus = true;
      })
      .addCase(getAllRequests.fulfilled, (state, action) => {
        state.loadingStatus = false;
        state.allRequestDetails = action.payload.requestData;
      })
      .addCase(getAllRequests.rejected, (state, action) => {
        state.loadingStatus = true;
        state.error = action.payload;
      })
      .addCase(updateCaptainStatus.pending, (state) => {
        state.loadingStatus = true;
      })
      .addCase(updateCaptainStatus.fulfilled, (state, action) => {
        state.loadingStatus = false;
        state.allRequestDetails = state.allRequestDetails.filter(
          (itam) => itam._id !== action.payload.request_id.toString()
        );
        if (action.payload.data) {
          state.allCaptainsDetails = [
            ...state.allCaptainsDetails,
            action.payload.data,
          ];
        }
        state.updateStatus = "Successfully Update";
      })
      .addCase(updateCaptainStatus.rejected, (state, action) => {
        state.loadingStatus = true;
        state.error = action.payload;
      })
      .addCase(getLast24HoursBooking.pending, (state) => {
        state.loadingStatus = true;
      })
      .addCase(getLast24HoursBooking.fulfilled, (state, action) => {
        state.loadingStatus = false;
        state.todayBookingDetails = action.payload.data;
      })
      .addCase(getLast24HoursBooking.rejected, (state, action) => {
        state.loadingStatus = true;
        state.error = action.payload;
      })
      .addCase(createFinance.pending, (state) => {
        state.loadingStatus = true;
      })
      .addCase(createFinance.fulfilled, (state, action) => {
        state.loadingStatus = false;
      })
      .addCase(createFinance.rejected, (state, action) => {
        state.loadingStatus = true;
        state.error = action.payload;
      });
  },
  reducers: {
    handleResetError(state) {
      state.error = null;
      state.loadingStatus = false;
    },
    handleToAddRequest(state, action) {
      state.allRequestDetails = [...state.allRequestDetails, action.payload];
    },
    handleToaddNewUserInfo(state, action) {
      state.allUsersDetails = [...state.allUsersDetails, action.payload];
    },
    handleToaddNewBookingInfo(state, action) {
      state.allBookingDetails = [...state.allBookingDetails, action.payload];
      state.todayBookingDetails = [
        ...state.todayBookingDetails,
        action.payload,
      ];
    },
    handleToCheckTodayBookingStateAndUpdate(state) {
      let date = new Date();
      const last24Hours = new Date(date.getTime() - 24 * 60 * 60 * 1000);
      if (state.todayBookingDetails.length !== 0) {
        state.todayBookingDetails = state.todayBookingDetails.filter(
          (i) => new Date(i.createdAt) >= last24Hours
        );
      }
    },
  },
});

export default adminSlice.reducer;
export const {
  handleResetError,
  handleToAddRequest,
  handleToaddNewUserInfo,
  handleToaddNewBookingInfo,
  handleToCheckTodayBookingStateAndUpdate,
} = adminSlice.actions;

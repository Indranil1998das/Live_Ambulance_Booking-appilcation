import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
const initialState = {
  loadingStatus: false,
  Success: null,
  statusMessage: "",
  userInfo: null,
  captainSignUpInfo: null,
  nearbyCaptains: [],
  updateStatus: null,
  chosenCaptain: null,
  authStatus: false,
  errorstatusMessage: null,
};

// Sign Up for user
export const handlePostSignUpAPI = createAsyncThunk(
  "SIGNUP",
  async (args, { rejectWithValue }) => {
    try {
      const config = {
        headers: {
          "Content-Type": "application/json",
        },
      };
      const { data } = await axios.post(
        "/api/v1/user/new",
        {
          fullName: {
            firstName: args.firstName,
            lastName: args.lastName,
          },
          email: args.email,
          password: args.password,
          confirmPassword: args.confirmPassword,
          profilePhoto: args.profilePhoto,
          phoneNumber: args.phoneNumber,
        },
        config
      );
      return data;
    } catch (err) {
      return rejectWithValue(err.response.data.message);
    }
  }
);

//Login for user
export const handlePostLoginAPI = createAsyncThunk(
  "LOGIN",
  async (args, { rejectWithValue }) => {
    try {
      const config = {
        headers: {
          "Content-Type": "application/json",
        },
      };
      const { data } = await axios.post(
        "/api/v1/common/login",
        {
          email: args.email,
          password: args.password,
        },
        config
      );
      return data;
    } catch (err) {
      return rejectWithValue(err.response.data.message);
    }
  }
);

// get me when you logged in
export const handleGetLoggedProfileAPI = createAsyncThunk(
  "GET_LOGGED",
  async (args, { rejectWithValue }) => {
    try {
      const { data } = await axios.get("/api/v1/common/profile/logged");
      return data;
    } catch (err) {
      return rejectWithValue(err.response.data.message);
    }
  }
);

//Logout
export const handlePutLogOutProfileAPI = createAsyncThunk(
  "LOGOUT",
  async (args, { rejectWithValue }) => {
    try {
      const { data } = await axios.put("/api/v1/common/logout");
      return data;
    } catch (err) {
      return rejectWithValue(err.response.data.message);
    }
  }
);

// Get Captain in Radius
export const handleGetCaptainInRadiusAPI = createAsyncThunk(
  "CAPTAIN_IN_RADIUS",
  async (args, { rejectWithValue }) => {
    try {
      const { data } = await axios.get(
        `/api/v1/captains/nearby?originLtd=${args.Ltd}&originLng=${args.Lng}&radius=2&originAddress=${args.originAddress}&destinationAddress=${args.destinationAddress}`
      );
      return data;
    } catch (err) {
      return rejectWithValue(err.response.data.message);
    }
  }
);

//Captain send data to check
export const handlePostCaptaindataToCheckAPI = createAsyncThunk(
  "CREATE_CAPTAIN_PROFILE",
  async (args, { rejectWithValue }) => {
    try {
      const config = {
        headers: {
          "Content-Type": "application/json",
        },
      };
      const { data } = await axios.post(
        "/api/v1/captain/profile/create",
        {
          fullName: {
            firstName: args.firstName,
            lastName: args.lastName,
          },
          email: args.email,
          password: args.password,
          confirmPassword: args.confirmPassword,
          phoneNumber: args.phoneNumber,
          profilePhoto: args.profilePhoto,
          licenseNumber: args.licenseNumber,
          licensePhoto: args.licensePhoto,
          adharCardNumber: args.adharCardNumber,
          adharCardPhoto: args.adharCardPhoto,
          ambulancesInfo: {
            ambulancesType: args.ambulancesType,
            ambulancesVehicleName: args.ambulancesVehicleName,
            ambulancesPhotos: args.ambulancesPhotos,
            ambulancesNumberPlate: args.ambulancesNumberPlate,
            facilities: args.facilities,
          },
          pricePerKm: args.pricePerKm,
          bankAccountNumber: args.bankAccountNumber,
          bankIFSCcode: args.bankIFSCcode,
        },
        config
      );
      return data;
    } catch (err) {
      return rejectWithValue(err.response.data.message);
    }
  }
);

export const userSlice = createSlice({
  name: "user",
  initialState,
  extraReducers: (builder) => {
    // Sign in section
    builder
      .addCase(handlePostSignUpAPI.pending, (state) => {
        state.Success = false;
        state.loadingStatus = true;
        state.authStatus = false;
      })
      .addCase(handlePostSignUpAPI.fulfilled, (state, action) => {
        state.Success = true;
        state.loadingStatus = false;
        state.statusMessage = "Successfully Register Your Information";
        state.authStatus = true;
        state.userInfo = action.payload.data;
      })
      .addCase(handlePostSignUpAPI.rejected, (state, action) => {
        state.Success = false;
        state.loadingStatus = true;
        state.authStatus = false;
        state.errorstatusMessage = action.payload;
      })

      // Login section
      .addCase(handlePostLoginAPI.pending, (state) => {
        state.Success = false;
        state.loadingStatus = true;
        state.authStatus = false;
      })
      .addCase(handlePostLoginAPI.fulfilled, (state, action) => {
        state.Success = true;
        state.loadingStatus = false;
        state.statusMessage = "Successfully Login.";
        state.authStatus = true;
        state.userInfo = action.payload.data;
      })
      .addCase(handlePostLoginAPI.rejected, (state, action) => {
        state.Success = false;
        state.loadingStatus = true;
        state.authStatus = false;
        state.errorstatusMessage = action.payload;
      })
      //Logged in Profile get
      .addCase(handleGetLoggedProfileAPI.pending, (state) => {
        state.loadingStatus = true;
      })
      .addCase(handleGetLoggedProfileAPI.fulfilled, (state, action) => {
        state.loadingStatus = false;
        state.authStatus = true;
        state.userInfo = action.payload.data;
      })
      .addCase(handleGetLoggedProfileAPI.rejected, (state, action) => {
        state.loadingStatus = true;
        state.errorstatusMessage = action.payload;
      })
      //Logout
      .addCase(handlePutLogOutProfileAPI.pending, (state) => {
        state.loadingStatus = true;
      })
      .addCase(handlePutLogOutProfileAPI.fulfilled, (state, action) => {
        state.Success = true;
        state.loadingStatus = false;
        state.statusMessage = "Successfully Logout";
        state.authStatus = false;
        state.userInfo = {};
      })
      .addCase(handlePutLogOutProfileAPI.rejected, (state, action) => {
        state.Success = false;
        state.loadingStatus = true;
        state.errorstatusMessage = action.payload;
      })
      //Send data to Check for captain
      .addCase(handlePostCaptaindataToCheckAPI.pending, (state) => {
        state.loadingStatus = true;
        state.requestSuccess = false;
      })
      .addCase(handlePostCaptaindataToCheckAPI.fulfilled, (state, action) => {
        state.loadingStatus = false;
        state.Success = true;
        state.captainSignUpInfo = action.payload.data;
        state.statusMessage =
          "Please wait for verification. Once the verification is complete, you will receive an email at your registered email ID.";
      })
      .addCase(handlePostCaptaindataToCheckAPI.rejected, (state, action) => {
        state.loadingStatus = true;
        state.Success = false;
        state.errorstatusMessage = action.payload;
      })
      //Get captain in radius
      .addCase(handleGetCaptainInRadiusAPI.pending, (state) => {
        state.loadingStatus = true;
      })
      .addCase(handleGetCaptainInRadiusAPI.fulfilled, (state, action) => {
        state.loadingStatus = false;
        state.nearbyCaptains = action.payload.captainsData;
      })
      .addCase(handleGetCaptainInRadiusAPI.rejected, (state, action) => {
        state.loadingStatus = true;
        state.errorstatusMessage = action.payload;
      });
  },
  reducers: {
    handleErrorResetAndSuccess(state) {
      state.loadingStatus = false;
      state.Success = null;
      state.statusMessage = "";
      state.captainSignUpInfo = null;
      state.errorstatusMessage = null;
      state.updateStatus = null;
    },
    handleSelectedCaptain(state, action) {
      state.chosenCaptain = action.payload;
    },
    handleUnselectedCaptain(state) {
      state.chosenCaptain = null;
    },
  },
});

export default userSlice.reducer;
export const {
  handleErrorResetAndSuccess,
  handleSelectedCaptain,
  handleUnselectedCaptain,
} = userSlice.actions;

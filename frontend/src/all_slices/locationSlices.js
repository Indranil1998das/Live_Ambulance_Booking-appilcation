import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
const initialState = {
  loadingStatus: false,
  currentLocationOfCaptain: null,
  originAddress: "",
  originType: null,
  originAddressCoordinate: null,
  destinationAddress: "",
  destinationType: null,
  destinationAddressCoordinate: null,
  suggestedLocations: [],
  errorMessage: null,
};

export const handleGetLocationSuggestionsAPI = createAsyncThunk(
  "LOCATION_SUGGESTION",
  async (args, { rejectWithValue }) => {
    try {
      let { data } = await axios.get(`api/v1/suggestions?input= ${args}`);
      return data;
    } catch (err) {
      return rejectWithValue(err.response.data.message);
    }
  }
);

export const handleGetLocationSuggestionsHospitalAPI = createAsyncThunk(
  "LOCATION_HOSPITAL_SUGGESTIONS",
  async (args, { rejectWithValue }) => {
    try {
      let { data } = await axios.get(`/api/v1/suggestions/hospital/${args}`);
      return data;
    } catch (err) {
      return rejectWithValue(err.response.data.message);
    }
  }
);

export const handleGetCoordinateFromAddressAPI = createAsyncThunk(
  "LOCATION_COORDINATE",
  async (args, { rejectWithValue }) => {
    try {
      let { data } = await axios.get(
        `/api/v1/coordinates?address=${args.address}`
      );
      data = {
        data: data,
        address: args.address,
        typeOfAddress: args.typeOfAddress,
        type: args.inputFieldName,
      };
      return data;
    } catch (err) {
      return rejectWithValue(err.response.data.message);
    }
  }
);

export const handleGetAddressFromCoordinateAPI = createAsyncThunk(
  "LOCATION_ADDRESS",
  async (args, { rejectWithValue }) => {
    try {
      let { data } = await axios.get(
        `/api/v1/address/coordinates?lat=${args.lat}&lng=${args.lng}`
      );
      data = {
        address: data.address,
        coordinate: {
          lat: args.lat,
          lng: args.lng,
        },
      };
      return data;
    } catch (err) {
      return rejectWithValue(err.response.data.message);
    }
  }
);

export const locationSlice = createSlice({
  name: "location",
  initialState,
  extraReducers: (builder) => {
    // Location suggestion
    builder
      .addCase(handleGetLocationSuggestionsAPI.pending, (state) => {
        state.suggestedLocations = [];
      })
      .addCase(handleGetLocationSuggestionsAPI.fulfilled, (state, action) => {
        state.suggestedLocations = action.payload;
      })
      .addCase(handleGetLocationSuggestionsAPI.rejected, (state, action) => {
        state.suggestedLocations = [];
        state.errorMessage = action.payload;
      })
      .addCase(handleGetLocationSuggestionsHospitalAPI.pending, (state) => {
        state.suggestedLocations = [];
        state.errorMessage = null;
      })
      .addCase(
        handleGetLocationSuggestionsHospitalAPI.fulfilled,
        (state, action) => {
          state.suggestedLocations = action.payload.hospitals;
        }
      )
      .addCase(
        handleGetLocationSuggestionsHospitalAPI.rejected,
        (state, action) => {
          state.suggestedLocations = [];
          state.errorMessage = action.payload;
        }
      )
      .addCase(handleGetCoordinateFromAddressAPI.pending, (state) => {
        state.loadingStatus = true;
      })
      .addCase(handleGetCoordinateFromAddressAPI.fulfilled, (state, action) => {
        state.loadingStatus = false;
        if (action.payload.typeOfAddress === "originAddress") {
          state.originAddress = action.payload.address;
          state.originType = action.payload.type;
          state.originAddressCoordinate = action.payload.data;
        }
        if (action.payload.typeOfAddress === "destinationAddress") {
          state.destinationAddress = action.payload.address;
          state.destinationType = action.payload.type;
          state.destinationAddressCoordinate = action.payload.data;
        }
      })
      .addCase(handleGetCoordinateFromAddressAPI.rejected, (state, action) => {
        state.loadingStatus = true;
        state.errorMessage = action.payload;
      })
      .addCase(handleGetAddressFromCoordinateAPI.pending, (state) => {
        state.loadingStatus = true;
      })
      .addCase(handleGetAddressFromCoordinateAPI.fulfilled, (state, action) => {
        state.loadingStatus = false;
        state.originAddress = action.payload.address;
        state.originAddressCoordinate = action.payload.coordinate;
        state.originType = "myLocation";
      })
      .addCase(handleGetAddressFromCoordinateAPI.rejected, (state, action) => {
        state.loadingStatus = true;
        state.errorMessage = action.payload;
      });
  },
  reducers: {
    handleSuggestionReset(state) {
      state.suggestedLocations = [];
    },
    handleResetOriginAddressAndCoordinate(state) {
      state.originAddress = "";
      state.originAddressCoordinate = null;
    },
    handleResetDestinationAddressAndCoordinate(state) {
      state.destinationAddress = "";
      state.destinationAddressCoordinate = null;
    },
    handleCaptainCurrent(state, action) {
      state.currentLocationOfCaptain = action.payload;
    },
  },
});

export const {
  handleSuggestionReset,
  handleAddressResetAndCoordinate,
  handleResetOriginAddressAndCoordinate,
  handleResetDestinationAddressAndCoordinate,
  handleCaptainCurrent,
} = locationSlice.actions;
export default locationSlice.reducer;

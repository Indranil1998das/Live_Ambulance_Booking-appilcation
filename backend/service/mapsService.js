const axios = require("axios");
exports.getAddressCoordinate = async (address) => {
  const URL = `https://maps.googleapis.com/maps/api/geocode/json?address=${encodeURIComponent(
    address
  )}&key=${process.env.GOOGLE_MAP_API_KEY}`;
  try {
    const response = await axios.get(URL);
    if (response.data.status === "OK") {
      const location = response.data.results[0].geometry.location;
      return {
        lat: location.lat,
        lng: location.lng,
      };
    } else {
      throw new Error("Unable to fetch coordinates");
    }
  } catch (error) {
    throw error;
  }
};

exports.getDistanceAndTime = async (originAddress, destinationAddress) => {
  const URL = `https://maps.googleapis.com/maps/api/distancematrix/json?origins=${encodeURIComponent(
    originAddress
  )}&destinations=${encodeURIComponent(destinationAddress)}&key=${
    process.env.GOOGLE_MAP_API_KEY
  }`;
  try {
    const response = await axios.get(URL);
    if (response.data.status === "OK") {
      if (response.data.rows[0].elements[0].status === "ZERO_RESULTS") {
        throw new Error("No routes found");
      }

      return response.data.rows[0].elements[0];
    } else {
      throw new Error("Unable to fetch distance and time");
    }
  } catch (err) {
    throw err;
  }
};

exports.getDistanceAndTimeUseingCoors = async (
  originLat,
  originLng,
  destinationLat,
  destinationLng
) => {
  const URL = `https://maps.googleapis.com/maps/api/distancematrix/json?origins=${originLat},${originLng}&destinations=${destinationLat},${destinationLng}&key=${process.env.GOOGLE_MAP_API_KEY}`;
  try {
    const response = await axios.get(URL);
    if (response.data.status === "OK") {
      if (response.data.rows[0].elements[0].status === "ZERO_RESULTS") {
        throw new Error("No routes found");
      }

      return response.data.rows[0].elements[0];
    } else {
      throw new Error("Unable to fetch distance and time");
    }
  } catch (err) {
    throw err;
  }
};

exports.getAddressFromCoords = async (lat, lng) => {
  const URL = `https://maps.googleapis.com/maps/api/geocode/json?latlng=${lat},${lng}&key=${process.env.GOOGLE_MAP_API_KEY}`;
  try {
    const response = await axios.get(URL);
    if (response.data.status === "OK") {
      if (!response.data.results[0]) {
        throw new Error("Address not found");
      }
      return response.data.results[0].formatted_address;
    } else {
      throw new Error("Unable to fetch the Address");
    }
  } catch (err) {
    throw err;
  }
};

exports.getStateFromCoords = async (lat, lng) => {
  try {
    const URL = `https://maps.googleapis.com/maps/api/geocode/json?latlng=${lat},${lng}&key=${process.env.GOOGLE_MAP_API_KEY}`;
    const response = await axios.get(URL);
    if (response.data.status === "OK") {
      for (const component of response.data.results[0].address_components) {
        if (component.types.includes("administrative_area_level_1")) {
          return component.long_name;
        }
      }
    } else {
      return null;
    }
  } catch (err) {
    throw err;
  }
};

exports.getSuggestions = async (input) => {
  if (!input) {
    throw new Error("query is required");
  }
  const URL = `https://maps.googleapis.com/maps/api/place/autocomplete/json?input=${encodeURIComponent(
    input
  )}&key=${process.env.GOOGLE_MAP_API_KEY}`;
  try {
    const response = await axios.get(URL);
    if (response.data.status === "OK") {
      return response.data.predictions.map((item) => item.description);
    } else {
      throw new Error("Unable to fetch suggestions");
    }
  } catch (err) {
    throw err;
  }
};

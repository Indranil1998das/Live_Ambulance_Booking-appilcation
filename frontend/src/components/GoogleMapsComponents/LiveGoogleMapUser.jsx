import React, { useState, useEffect } from "react";
import { GoogleMap, Marker } from "@react-google-maps/api";
import { useSelector } from "react-redux";

function LiveGoogleMapUser({
  isManualLocationPanelOpen,
  isSearchResultPanelOpen,
}) {
  const {
    originAddressCoordinate,
    destinationAddressCoordinate,
    destinationType,
  } = useSelector((state) => state.locationInfo);
  const { nearbyCaptains } = useSelector((state) => state.userAllInfo);
  const [currentLocation, setCurrentLocation] = useState({
    lat: 0,
    lng: 0,
  });

  useEffect(() => {
    if (isSearchResultPanelOpen === true && originAddressCoordinate) {
      setCurrentLocation({
        lat: originAddressCoordinate.lat,
        lng: originAddressCoordinate.lng,
      });
    } else if (destinationAddressCoordinate) {
      setCurrentLocation({
        lat: destinationAddressCoordinate.lat,
        lng: destinationAddressCoordinate.lng,
      });
    } else if (originAddressCoordinate) {
      setCurrentLocation({
        lat: originAddressCoordinate.lat,
        lng: originAddressCoordinate.lng,
      });
    } else if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition((position) => {
        setCurrentLocation({
          lat: position.coords.latitude,
          lng: position.coords.longitude,
        });
      });
    }
  }, [
    destinationAddressCoordinate,
    originAddressCoordinate,
    isSearchResultPanelOpen,
  ]);

  const locationIcon = {
    url: "person.png",
    scaledSize: { width: 35, height: 35 },
  };

  const destinationHospital = {
    url: "hospital.png",
    scaledSize: { width: 40, height: 40 },
  };
  const destinationHome = {
    url: "home.png",
    scaledSize: { width: 40, height: 40 },
  };

  const amubulaceIcon = {
    url: "ambulance.png",
    scaledSize: { width: 40, height: 40 },
  };
  return (
    isManualLocationPanelOpen && (
      <GoogleMap
        mapContainerStyle={{
          width: "100%",
          height: "70vh",
          objectFit: "cover",
          overflow: "hidden",
        }}
        center={{
          lat: currentLocation.lat - 0.003,
          lng: currentLocation.lng - 0.003,
        }}
        zoom={13}
        options={{
          zoomControl: false,
          streetViewControl: false,
          mapTypeControl: false,
          fullscreenControl: false,
        }}
      >
        {originAddressCoordinate && (
          <Marker
            position={{
              lat: originAddressCoordinate.lat,
              lng: originAddressCoordinate.lng,
            }}
            icon={locationIcon}
          />
        )}
        {destinationAddressCoordinate && (
          <Marker
            position={{
              lat: destinationAddressCoordinate.lat,
              lng: destinationAddressCoordinate.lng,
            }}
            icon={
              destinationType === "Home" ? destinationHome : destinationHospital
            }
          />
        )}

        {nearbyCaptains.length !== 0 &&
          nearbyCaptains.map((i, index) => (
            <Marker
              position={i.info.location}
              icon={amubulaceIcon}
              key={index}
            />
          ))}
      </GoogleMap>
    )
  );
}

export default LiveGoogleMapUser;

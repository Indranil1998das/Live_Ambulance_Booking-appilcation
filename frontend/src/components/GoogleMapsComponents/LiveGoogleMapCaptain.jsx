import React from "react";
import { GoogleMap, Marker } from "@react-google-maps/api";
import { useSelector } from "react-redux";
function LiveGoogleMapCaptain() {
  const { currentLocationOfCaptain } = useSelector(
    (state) => state.locationInfo
  );
  const [currentLocation, setCurrentLocation] = React.useState({
    lat: 0,
    lng: 0,
  });
  React.useEffect(() => {
    if (currentLocationOfCaptain) {
      setCurrentLocation({
        lat: Number(currentLocationOfCaptain.lat),
        lng: Number(currentLocationOfCaptain.lng),
      });
    } else {
      if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition((position) => {
          setCurrentLocation({
            lat: position.coords.latitude,
            lng: position.coords.longitude,
          });
        });
      }
    }
  }, [currentLocationOfCaptain]);

  const amubulaceIcon = {
    url: "/ambulance.png",
    scaledSize: { width: 40, height: 40 },
  };
  return (
    <GoogleMap
      mapContainerStyle={{
        width: "100%",
        height: "100%",
        objectFit: "contain",
      }}
      center={currentLocation}
      zoom={18}
      options={{
        zoomControl: false,
        streetViewControl: false,
        mapTypeControl: false,
        fullscreenControl: false,
      }}
    >
      <Marker position={currentLocation} icon={amubulaceIcon} />
    </GoogleMap>
  );
}

export default LiveGoogleMapCaptain;

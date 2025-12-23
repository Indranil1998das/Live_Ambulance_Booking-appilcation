import React from "react";
import { GoogleMap, Marker, DirectionsRenderer } from "@react-google-maps/api";
function LiveGoogleLiveForNavigation({ startLocation, endLocation }) {
  const [directions, setDirections] = React.useState(null);
  React.useEffect(() => {
    const directionsService = new google.maps.DirectionsService();
    directionsService.route(
      {
        origin: startLocation,
        destination: endLocation,
        travelMode: google.maps.TravelMode.DRIVING,
      },
      (result, status) => {
        if (status === google.maps.DirectionsStatus.OK) {
          setDirections(result);
        } else {
          console.error("Directions request failed:", status);
        }
      }
    );
  }, [startLocation, endLocation]);
  const locationIcon = {
    url: "https://maps.google.com/mapfiles/ms/icons/red-dot.png",
    scaledSize: { width: 40, height: 40 },
  };

  const amubulaceIcon = {
    url: "/ambulance.png",
    scaledSize: { width: 40, height: 40 },
  };
  return (
    <GoogleMap
      mapContainerStyle={{ width: "100%", height: "60%", overflow: "hidden" }}
      center={startLocation}
      zoom={18}
      options={{
        tilt: 45,
        heading: 90,
        zoom: 10,
        zoomControl: false,
        streetViewControl: true,
        mapTypeControl: false,
        fullscreenControl: false,
        mapTypeId: "hybrid",
        gestureHandling: "greedy",
      }}
    >
      {startLocation && (
        <Marker position={startLocation} icon={amubulaceIcon} />
      )}
      {endLocation && <Marker position={endLocation} icon={locationIcon} />}
      {directions && (
        <DirectionsRenderer
          directions={directions}
          options={{ suppressMarkers: true }}
        />
      )}
    </GoogleMap>
  );
}
export default LiveGoogleLiveForNavigation;

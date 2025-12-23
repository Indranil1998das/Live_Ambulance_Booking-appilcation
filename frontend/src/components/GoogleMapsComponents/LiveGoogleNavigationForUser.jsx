import React from "react";
import { GoogleMap, Marker, DirectionsRenderer } from "@react-google-maps/api";
function LiveGoogleNavigationForUser({
  captainLocation,
  destinationLocation,
  pickupLocation,
  isPickUpDone,
  destination,
}) {
  const [directions, setDirections] = React.useState(null);
  React.useEffect(() => {
    const directionsService = new google.maps.DirectionsService();
    if (isPickUpDone) {
      directionsService.route(
        {
          origin: captainLocation,
          destination: destinationLocation,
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
    } else {
      directionsService.route(
        {
          origin: captainLocation,
          destination: pickupLocation,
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
    }
  }, [captainLocation, destinationLocation, pickupLocation, isPickUpDone]);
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
    <GoogleMap
      mapContainerStyle={{ width: "100%", height: "70%", overflow: "hidden" }}
      center={captainLocation}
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
      {captainLocation && (
        <Marker position={captainLocation} icon={amubulaceIcon} />
      )}
      {isPickUpDone ? (
        <>
          {destinationLocation && (
            <Marker
              position={destinationLocation}
              icon={`${
                destination === "Home" ? destinationHome : destinationHospital
              }`}
            />
          )}
        </>
      ) : (
        <>
          {pickupLocation && (
            <Marker position={pickupLocation} icon={locationIcon} />
          )}
        </>
      )}
      {directions && (
        <DirectionsRenderer
          directions={directions}
          options={{ suppressMarkers: true }}
        />
      )}
    </GoogleMap>
  );
}
export default LiveGoogleNavigationForUser;

import React, { useEffect, useState } from "react";
import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  CircleMarker,
  useMap
} from "react-leaflet";

import { collection, onSnapshot } from "firebase/firestore";
import { db } from "./firebase";

function LocationMarker() {
  const [position, setPosition] = useState(null);
  const map = useMap();

  useEffect(() => {
    navigator.geolocation?.getCurrentPosition(
      (location) => {
        const coords = [
          location.coords.latitude,
          location.coords.longitude
        ];

        setPosition(coords);
        map.flyTo(coords, 15);
      },
      () => console.log("Location permission denied")
    );
  }, [map]);

  return position ? (
    <Marker position={position}>
      <Popup>📍 Your Current Location</Popup>
    </Marker>
  ) : null;
}

function LiveMap() {
  const [reports, setReports] = useState([]);

  useEffect(() => {
    const unsubscribe = onSnapshot(
      collection(db, "reports"),
      (snapshot) => {
        const reportData = snapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data()
        }));

        setReports(reportData);
      },
      (error) => console.error("Map reports error:", error)
    );

    return () => unsubscribe();
  }, []);

  const getMarkerColor = (type = "") => {
    const hazard = type.toLowerCase();

    if (hazard.includes("accident")) return "red";
    if (hazard.includes("construction")) return "orange";
    if (hazard.includes("pothole")) return "gold";

    return "blue";
  };

  return (
    <div style={{ margin: "30px auto", maxWidth: "1100px" }}>
      <h2 style={{ textAlign: "center" }}>
        🗺️ Live Road Incident Map
      </h2>

      <MapContainer
        center={[22.7196, 75.8577]}
        zoom={13}
        style={{
          height: "450px",
          width: "100%",
          borderRadius: "12px"
        }}
      >
        <TileLayer
          attribution='&copy; OpenStreetMap'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        <LocationMarker />

        {reports.map((report) => {
          if (
            typeof report.latitude !== "number" ||
            typeof report.longitude !== "number"
          ) {
            return null;
          }

          return (
            <CircleMarker
              key={report.id}
              center={[report.latitude, report.longitude]}
              radius={9}
              pathOptions={{
                color: getMarkerColor(report.hazardType),
                fillColor: getMarkerColor(report.hazardType),
                fillOpacity: 0.8
              }}
            >
              <Popup>
                <strong>{report.hazardType}</strong>
                <br />
                📍 {report.location}
                <br />
                Status: {report.status}
                <br />
                {report.description}
              </Popup>
            </CircleMarker>
          );
        })}
      </MapContainer>

      <p style={{ textAlign: "center" }}>
        🔴 Accident &nbsp; 🟠 Construction &nbsp; 🟡 Pothole
      </p>
    </div>
  );
}

export default LiveMap;
import React from "react";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import L, { Icon } from "leaflet";
import "leaflet/dist/leaflet.css";

// Tipos
type LocationStatus = "ok" | "warning" | "error";

interface Location {
  id: number;
  lat: number;
  lng: number;
  name: string;
  status: LocationStatus;
}

interface MapProps {
  locations: Location[];
}

// Iconos
const redIcon = new L.Icon({
  iconUrl:
    "https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-red.png",
  shadowUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
});

const greenIcon = new L.Icon({
  iconUrl:
    "https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-green.png",
  shadowUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
});

const blueIcon = new L.Icon({
  iconUrl:
    "https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-blue.png",
  shadowUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
});

// Función para obtener icono según estado
const getIcon = (status: LocationStatus): Icon => {
  switch (status) {
    case "ok":
      return greenIcon;
    case "warning":
      return blueIcon;
    case "error":
      return redIcon;
    default:
      return blueIcon;
  }
};

// Componente Map
const Map: React.FC<MapProps> = ({ locations }) => {
  return (
    <MapContainer
      center={[19.4326, -99.1332]}
      zoom={12}
      style={{ height: "100%", width: "100%" }}
    >
      <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />

      {locations.map((loc) => (
        <Marker
          key={loc.id}
          position={[loc.lat, loc.lng]}
          icon={getIcon(loc.status)}
        >
          <Popup>
            <strong>{loc.name}</strong>
            <br />
            Estado: {loc.status}
          </Popup>
        </Marker>
      ))}
    </MapContainer>
  );
};

export default Map;

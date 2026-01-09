import React from "react";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import L, { Icon } from "leaflet";
import "leaflet/dist/leaflet.css";

// Tipos
type LocationStatus = "A" | "U" | "V";

interface Location {
  id: number;
  lat: number;
  lng: number;
  name: string;
  status: LocationStatus;
}

// Centro del mapa
type Center = [number, number];

interface MapProps {
  locations: Location[];
  center: Center;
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


const blackIcon = new L.Icon({
  iconUrl:
    "https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-black.png",
  shadowUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
});


// Función para obtener icono según estado
const getIcon = (category: LocationStatus): Icon => {
  switch (category) {
    case "A":
      return greenIcon;
    case "U":
      return blueIcon;
    case "V":
      return redIcon;
    default:
      return blackIcon;
  }
};

// Componente Map
const Map: React.FC<MapProps> = ({ locations, center }) => {
  return (
    <MapContainer
      center={center}
      zoom={15}
      style={{ height: "100%", width: "100%" }}
    >
      <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />

      {locations
        .filter(loc => loc.lat != null && loc.lng != null)
        .map((loc) => (
          <Marker
            key={loc.id}
            position={[loc.lat, loc.lng]}
            icon={getIcon(loc.category)}
          >
            <Popup>
              <strong>#{loc.id} {loc.title}</strong>
              <br />
              Desc: {loc.description}
            </Popup>
          </Marker>
        ))}
    </MapContainer>
  );
};

export default Map;

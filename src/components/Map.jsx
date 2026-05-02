import { useNavigate } from "react-router-dom";
import styles from "./Map.module.css";
import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  useMap,
  useMapEvents,
} from "react-leaflet";
import { useCities } from "../Contexts/CitiesContext";
import { useEffect, useState } from "react";
import { useGeolocation } from "./../hooks/useGeolocation";
import Button from "./Button";
import { useUrlPosition } from "../hooks/useUrlPosition";

const DEFAULT_POSITION = [40, 0];

function isValidPosition(position) {
  return (
    Array.isArray(position) &&
    position.length === 2 &&
    position.every((value) => Number.isFinite(value))
  );
}

function Map() {
  const navigate = useNavigate();
  const { cities } = useCities();
  const [mapPosition, setMapPosition] = useState(DEFAULT_POSITION);

  const {
    isLoading: isLoadingPosition,
    position: geolocationPosition,
    getPosition,
  } = useGeolocation();

  const [mapLat, mapLng] = useUrlPosition();
  useEffect(
    function () {
      if (
        mapLat &&
        mapLng &&
        Number.isFinite(mapLat) &&
        Number.isFinite(mapLng)
      ) {
        setMapPosition([mapLat, mapLng]);
      }
    },
    [ mapLat, mapLng],
  );

  useEffect(
    function () {
      if (
        Number.isFinite(geolocationPosition?.lat) &&
        Number.isFinite(geolocationPosition?.lng)
      ) {
        const { lat, lng } = geolocationPosition;

        setMapPosition([lat, lng]);
        navigate(`/app/form?lat=${lat}&lng=${lng}`);
      }
    },
    [geolocationPosition, navigate],
  );

  return (
    <div className={styles.mapContainer}>
      {!geolocationPosition && (
        <Button type="position" onClick={getPosition}>
          {isLoadingPosition ? "Loading..." : "Use your position"}
        </Button>
      )}  
      <MapContainer
        center={mapPosition}
        zoom={6}
        scrollWheelZoom={true}
        className={styles.map}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
          url="https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png"
        />
        {cities.map((city) => {
          if (
            !Number.isFinite(city.position?.lat) ||
            !Number.isFinite(city.position?.lng)
          ) {
            return null;
          }

          return (
            <Marker
              position={[city.position.lat, city.position.lng]}
              key={city.id}
            >
              <Popup>
                <span>{city.emoji}</span> <span>{city.cityName}</span>
              </Popup>
            </Marker>
          );
        })}
        <ChangeCentre position={mapPosition} />
        <DetectClick />
      </MapContainer>
    </div>
  );
}

function ChangeCentre({ position }) {
  const map = useMap();

  useEffect(
    function () {
      if (isValidPosition(position)) map.setView(position);
    },
    [map, position],
  );

  return null;
}

function DetectClick() {
  const navigate = useNavigate();

  useMapEvents({
    click: (e) => navigate(`/app/form?lat=${e.latlng.lat}&lng=${e.latlng.lng}`),
  });

  return null;
}

export default Map;

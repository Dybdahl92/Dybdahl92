"use client";

import { useEffect, useMemo } from "react";
import L from "leaflet";
import {
  MapContainer,
  Marker,
  Popup,
  TileLayer,
  useMap,
} from "react-leaflet";
import { formatDistanceKm } from "@/lib/distance";
import {
  SPORT_LABELS,
  type ClubWithDistance,
  type Coords,
} from "@/lib/types";

const clubIcon = L.icon({
  iconUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  iconRetinaUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
  shadowUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41],
});

const userIcon = L.divIcon({
  className: "",
  html: `<div style="width:18px;height:18px;border-radius:9999px;background:#2563eb;border:3px solid white;box-shadow:0 0 0 2px #2563eb;"></div>`,
  iconSize: [18, 18],
  iconAnchor: [9, 9],
});

type Props = {
  clubs: ClubWithDistance[];
  userCoords: Coords | null;
  focusedId: string | null;
  onMarkerClick: (id: string) => void;
};

function FitBounds({
  clubs,
  userCoords,
}: {
  clubs: ClubWithDistance[];
  userCoords: Coords | null;
}) {
  const map = useMap();

  useEffect(() => {
    const points: [number, number][] = clubs.map((c) => [
      c.coords.lat,
      c.coords.lng,
    ]);
    if (userCoords) points.push([userCoords.lat, userCoords.lng]);
    if (points.length === 0) return;
    if (points.length === 1) {
      map.setView(points[0], 12);
      return;
    }
    const bounds = L.latLngBounds(points);
    map.fitBounds(bounds, { padding: [40, 40], maxZoom: 13 });
  }, [clubs, userCoords, map]);

  return null;
}

function FocusClub({
  clubs,
  focusedId,
}: {
  clubs: ClubWithDistance[];
  focusedId: string | null;
}) {
  const map = useMap();

  useEffect(() => {
    if (!focusedId) return;
    const club = clubs.find((c) => c.id === focusedId);
    if (!club) return;
    map.flyTo([club.coords.lat, club.coords.lng], 14, { duration: 0.6 });
  }, [focusedId, clubs, map]);

  return null;
}

export default function SportsMap({
  clubs,
  userCoords,
  focusedId,
  onMarkerClick,
}: Props) {
  const center = useMemo<[number, number]>(() => {
    if (userCoords) return [userCoords.lat, userCoords.lng];
    return [56.0, 11.0];
  }, [userCoords]);

  return (
    <div className="h-[60vh] w-full overflow-hidden rounded-xl border border-slate-200 shadow-sm md:h-[75vh]">
      <MapContainer center={center} zoom={7} scrollWheelZoom>
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <FitBounds clubs={clubs} userCoords={userCoords} />
        <FocusClub clubs={clubs} focusedId={focusedId} />
        {userCoords && (
          <Marker
            position={[userCoords.lat, userCoords.lng]}
            icon={userIcon}
          >
            <Popup>Din position</Popup>
          </Marker>
        )}
        {clubs.map((club) => (
          <Marker
            key={club.id}
            position={[club.coords.lat, club.coords.lng]}
            icon={clubIcon}
            eventHandlers={{
              click: () => onMarkerClick(club.id),
            }}
          >
            <Popup>
              <div className="space-y-1">
                <strong className="block text-sm">{club.name}</strong>
                <div className="text-xs text-slate-600">{club.address}</div>
                <div className="text-xs text-slate-700">
                  {club.sports.map((s) => SPORT_LABELS[s]).join(", ")}
                </div>
                {club.distanceKm != null && (
                  <div className="text-xs font-medium text-brand-600">
                    {formatDistanceKm(club.distanceKm)} væk
                  </div>
                )}
                {club.website && (
                  <a
                    href={club.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-medium text-brand-600 hover:underline"
                  >
                    Hjemmeside →
                  </a>
                )}
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
}

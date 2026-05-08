"use client";

import { useState } from "react";
import { geocodeAddress } from "@/lib/geocode";
import type { Coords } from "@/lib/types";

type Props = {
  userCoords: Coords | null;
  userLabel: string | null;
  onLocate: (coords: Coords, label: string) => void;
  onClear: () => void;
};

export function LocationInput({
  userCoords,
  userLabel,
  onLocate,
  onClear,
}: Props) {
  const [query, setQuery] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleGeolocate = () => {
    setError(null);
    if (!("geolocation" in navigator)) {
      setError("Din browser understøtter ikke positionsbestemmelse.");
      return;
    }
    setBusy(true);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        onLocate(
          { lat: pos.coords.latitude, lng: pos.coords.longitude },
          "Min position",
        );
        setBusy(false);
      },
      (err) => {
        setBusy(false);
        if (err.code === err.PERMISSION_DENIED) {
          setError("Adgang til position blev nægtet.");
        } else {
          setError("Kunne ikke hente din position. Prøv at indtaste adresse i stedet.");
        }
      },
      { enableHighAccuracy: true, timeout: 8000 },
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (!query.trim()) return;
    setBusy(true);
    try {
      const result = await geocodeAddress(query);
      if (!result) {
        setError("Vi kunne ikke finde den adresse. Prøv at være mere specifik.");
      } else {
        onLocate(result.coords, result.displayName);
        setQuery("");
      }
    } catch {
      setError("Der opstod en fejl ved opslag. Prøv igen.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="space-y-2">
      <h2 className="text-sm font-semibold text-slate-700">Din position</h2>
      <div className="flex flex-col gap-2 sm:flex-row sm:items-stretch">
        <button
          type="button"
          onClick={handleGeolocate}
          disabled={busy}
          className="rounded-lg bg-brand-600 px-4 py-2 text-sm font-medium text-white shadow-sm transition hover:bg-brand-700 disabled:cursor-not-allowed disabled:opacity-60"
        >
          Brug min position
        </button>
        <form onSubmit={handleSubmit} className="flex flex-1 gap-2">
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="… eller indtast by/adresse, fx Aarhus"
            className="flex-1 rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm shadow-sm outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500"
            disabled={busy}
          />
          <button
            type="submit"
            disabled={busy || !query.trim()}
            className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 shadow-sm transition hover:border-brand-500 hover:text-brand-600 disabled:cursor-not-allowed disabled:opacity-60"
          >
            Søg
          </button>
        </form>
      </div>
      {userCoords && userLabel && (
        <div className="flex items-center justify-between rounded-lg bg-brand-50 px-3 py-2 text-sm text-slate-700">
          <span className="truncate">
            <span className="font-medium">Position:</span> {userLabel}
          </span>
          <button
            type="button"
            onClick={onClear}
            className="ml-3 shrink-0 text-xs font-medium text-brand-600 hover:underline"
          >
            Fjern
          </button>
        </div>
      )}
      {error && (
        <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">
          {error}
        </p>
      )}
    </div>
  );
}

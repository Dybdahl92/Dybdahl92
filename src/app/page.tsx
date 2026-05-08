"use client";

import dynamic from "next/dynamic";
import { useMemo, useState } from "react";
import { ClubList } from "@/components/ClubList";
import { LocationInput } from "@/components/LocationInput";
import { SportFilterChips } from "@/components/SportFilterChips";
import { clubs as ALL_CLUBS } from "@/data/clubs";
import { haversineKm } from "@/lib/distance";
import {
  SPORT_TYPES,
  type ClubWithDistance,
  type Coords,
  type SportType,
} from "@/lib/types";

const SportsMap = dynamic(() => import("@/components/SportsMap"), {
  ssr: false,
  loading: () => (
    <div className="flex h-[60vh] w-full items-center justify-center rounded-xl border border-slate-200 bg-white text-sm text-slate-500 md:h-[75vh]">
      Indlæser kort…
    </div>
  ),
});

const AVAILABLE_SPORTS: SportType[] = SPORT_TYPES.filter((s) =>
  ALL_CLUBS.some((c) => c.sports.includes(s)),
);

export default function HomePage() {
  const [userCoords, setUserCoords] = useState<Coords | null>(null);
  const [userLabel, setUserLabel] = useState<string | null>(null);
  const [selectedSports, setSelectedSports] = useState<SportType[]>([]);
  const [focusedId, setFocusedId] = useState<string | null>(null);

  const filteredClubs = useMemo<ClubWithDistance[]>(() => {
    const matching = ALL_CLUBS.filter(
      (c) =>
        selectedSports.length === 0 ||
        c.sports.some((s) => selectedSports.includes(s)),
    );
    const annotated = matching.map((c) => ({
      ...c,
      distanceKm: userCoords ? haversineKm(userCoords, c.coords) : null,
    }));
    annotated.sort((a, b) => {
      const da = a.distanceKm ?? Infinity;
      const db = b.distanceKm ?? Infinity;
      if (da === db) return a.name.localeCompare(b.name, "da");
      return da - db;
    });
    return annotated;
  }, [selectedSports, userCoords]);

  const toggleSport = (sport: SportType) => {
    setSelectedSports((prev) =>
      prev.includes(sport)
        ? prev.filter((s) => s !== sport)
        : [...prev, sport],
    );
  };

  const handleLocate = (coords: Coords, label: string) => {
    setUserCoords(coords);
    setUserLabel(label);
  };

  const handleClearLocation = () => {
    setUserCoords(null);
    setUserLabel(null);
  };

  return (
    <main className="mx-auto max-w-7xl px-4 py-8 md:py-12">
      <header className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight text-slate-900 md:text-4xl">
          Find sportsklubber nær dig
        </h1>
        <p className="mt-2 max-w-2xl text-slate-600">
          Søg efter lokale sportsforeninger i Danmark. Filtrér på sportsgren,
          se klubberne på kortet, og find ud af hvor langt der er til hver
          enkelt.
        </p>
      </header>

      <section className="mb-6 grid gap-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm md:grid-cols-2">
        <LocationInput
          userCoords={userCoords}
          userLabel={userLabel}
          onLocate={handleLocate}
          onClear={handleClearLocation}
        />
        <SportFilterChips
          available={AVAILABLE_SPORTS}
          selected={selectedSports}
          onToggle={toggleSport}
          onClear={() => setSelectedSports([])}
        />
      </section>

      <section className="grid gap-6 md:grid-cols-5">
        <div className="md:col-span-3">
          <SportsMap
            clubs={filteredClubs}
            userCoords={userCoords}
            focusedId={focusedId}
            onMarkerClick={setFocusedId}
          />
        </div>
        <div className="md:col-span-2 md:max-h-[75vh] md:overflow-y-auto md:pr-1">
          <ClubList
            clubs={filteredClubs}
            focusedId={focusedId}
            onSelect={setFocusedId}
            hasUserLocation={userCoords !== null}
          />
        </div>
      </section>

      <footer className="mt-10 text-center text-xs text-slate-500">
        Korttjeneste fra OpenStreetMap-bidragsydere. Klubdata er en kurateret
        demoliste.
      </footer>
    </main>
  );
}

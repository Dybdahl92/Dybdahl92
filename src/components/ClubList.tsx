"use client";

import type { ClubWithDistance } from "@/lib/types";
import { ClubCard } from "./ClubCard";

type Props = {
  clubs: ClubWithDistance[];
  focusedId: string | null;
  onSelect: (id: string) => void;
  hasUserLocation: boolean;
};

export function ClubList({
  clubs,
  focusedId,
  onSelect,
  hasUserLocation,
}: Props) {
  return (
    <div className="space-y-3">
      <div className="flex items-baseline justify-between">
        <h2 className="text-sm font-semibold text-slate-700">
          {clubs.length}{" "}
          {clubs.length === 1 ? "klub fundet" : "klubber fundet"}
        </h2>
        {hasUserLocation && (
          <span className="text-xs text-slate-500">Sorteret efter afstand</span>
        )}
      </div>
      {clubs.length === 0 ? (
        <p className="rounded-lg bg-white p-6 text-center text-sm text-slate-500">
          Ingen klubber matcher dine valg. Prøv at fjerne et filter.
        </p>
      ) : (
        <ul className="space-y-3">
          {clubs.map((club) => (
            <li key={club.id}>
              <ClubCard
                club={club}
                isFocused={focusedId === club.id}
                onSelect={onSelect}
              />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

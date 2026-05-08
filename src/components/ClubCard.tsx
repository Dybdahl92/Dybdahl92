"use client";

import { formatDistanceKm } from "@/lib/distance";
import { SPORT_LABELS, type ClubWithDistance } from "@/lib/types";

type Props = {
  club: ClubWithDistance;
  isFocused: boolean;
  onSelect: (id: string) => void;
};

export function ClubCard({ club, isFocused, onSelect }: Props) {
  return (
    <button
      type="button"
      onClick={() => onSelect(club.id)}
      className={
        "w-full rounded-xl border p-4 text-left shadow-sm transition " +
        (isFocused
          ? "border-brand-600 bg-brand-50"
          : "border-slate-200 bg-white hover:border-brand-500 hover:shadow")
      }
    >
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <h3 className="truncate text-base font-semibold text-slate-900">
            {club.name}
          </h3>
          <p className="text-sm text-slate-600">{club.address}</p>
        </div>
        <div className="shrink-0 text-right">
          {club.distanceKm != null ? (
            <span className="inline-block rounded-full bg-brand-600 px-2.5 py-0.5 text-xs font-semibold text-white">
              {formatDistanceKm(club.distanceKm)}
            </span>
          ) : (
            <span className="text-xs text-slate-400">Sæt position</span>
          )}
        </div>
      </div>
      <div className="mt-3 flex flex-wrap gap-1.5">
        {club.sports.map((sport) => (
          <span
            key={sport}
            className="rounded-md bg-slate-100 px-2 py-0.5 text-xs text-slate-700"
          >
            {SPORT_LABELS[sport]}
          </span>
        ))}
      </div>
      {club.website && (
        <a
          href={club.website}
          target="_blank"
          rel="noopener noreferrer"
          onClick={(e) => e.stopPropagation()}
          className="mt-3 inline-block text-xs font-medium text-brand-600 hover:underline"
        >
          Besøg hjemmeside →
        </a>
      )}
    </button>
  );
}

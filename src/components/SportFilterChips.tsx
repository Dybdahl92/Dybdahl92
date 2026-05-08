"use client";

import { SPORT_LABELS, type SportType } from "@/lib/types";

type Props = {
  available: SportType[];
  selected: SportType[];
  onToggle: (sport: SportType) => void;
  onClear: () => void;
};

export function SportFilterChips({
  available,
  selected,
  onToggle,
  onClear,
}: Props) {
  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <h2 className="text-sm font-semibold text-slate-700">Filtrér på sport</h2>
        {selected.length > 0 && (
          <button
            type="button"
            onClick={onClear}
            className="text-xs font-medium text-brand-600 hover:underline"
          >
            Nulstil
          </button>
        )}
      </div>
      <div className="flex flex-wrap gap-2">
        {available.map((sport) => {
          const active = selected.includes(sport);
          return (
            <button
              key={sport}
              type="button"
              onClick={() => onToggle(sport)}
              className={
                "rounded-full border px-3 py-1 text-sm transition " +
                (active
                  ? "border-brand-600 bg-brand-600 text-white shadow-sm"
                  : "border-slate-300 bg-white text-slate-700 hover:border-brand-500 hover:text-brand-600")
              }
              aria-pressed={active}
            >
              {SPORT_LABELS[sport]}
            </button>
          );
        })}
      </div>
    </div>
  );
}

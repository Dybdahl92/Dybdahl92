import type { Coords } from "./types";

type NominatimResult = {
  lat: string;
  lon: string;
  display_name: string;
};

export async function geocodeAddress(
  query: string,
): Promise<{ coords: Coords; displayName: string } | null> {
  const trimmed = query.trim();
  if (!trimmed) return null;

  const url = new URL("https://nominatim.openstreetmap.org/search");
  url.searchParams.set("format", "json");
  url.searchParams.set("countrycodes", "dk");
  url.searchParams.set("limit", "1");
  url.searchParams.set("q", trimmed);

  const res = await fetch(url.toString(), {
    headers: {
      "Accept-Language": "da",
    },
  });

  if (!res.ok) {
    throw new Error(`Geocode request failed (${res.status})`);
  }

  const data = (await res.json()) as NominatimResult[];
  const first = data[0];
  if (!first) return null;

  return {
    coords: { lat: parseFloat(first.lat), lng: parseFloat(first.lon) },
    displayName: first.display_name,
  };
}

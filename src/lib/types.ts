export type Coords = { lat: number; lng: number };

export const SPORT_TYPES = [
  "fodbold",
  "haandbold",
  "badminton",
  "svoemning",
  "tennis",
  "golf",
  "loeb",
  "cykling",
  "gymnastik",
  "basketball",
  "ishockey",
  "roning",
  "sejlsport",
  "kampsport",
  "klatring",
  "fitness",
  "volleyball",
  "atletik",
  "ridning",
  "esport",
] as const;

export type SportType = (typeof SPORT_TYPES)[number];

export const SPORT_LABELS: Record<SportType, string> = {
  fodbold: "Fodbold",
  haandbold: "Håndbold",
  badminton: "Badminton",
  svoemning: "Svømning",
  tennis: "Tennis",
  golf: "Golf",
  loeb: "Løb",
  cykling: "Cykling",
  gymnastik: "Gymnastik",
  basketball: "Basketball",
  ishockey: "Ishockey",
  roning: "Roning",
  sejlsport: "Sejlsport",
  kampsport: "Kampsport",
  klatring: "Klatring",
  fitness: "Fitness",
  volleyball: "Volleyball",
  atletik: "Atletik",
  ridning: "Ridning",
  esport: "E-sport",
};

export type Club = {
  id: string;
  name: string;
  city: string;
  address: string;
  coords: Coords;
  sports: SportType[];
  website?: string;
};

export type ClubWithDistance = Club & { distanceKm: number | null };

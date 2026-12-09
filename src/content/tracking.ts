/**
 * Example satellite tracks. Positions are not live.
 * A future tag API can replace `positions` without changing the map component:
 * latitude north, longitude east (west of Greenwich is negative).
 */
export type TrackPosition = {
  lat: number;
  lng: number;
};

export type SatelliteTrack = {
  id: string;
  name: string;
  species: string;
  daysAtSea: number;
  distanceKm: number;
  lastUpdate: string;
  /** Oldest first, latest last. The last point is the current example position. */
  positions: TrackPosition[];
};

export const trackingIntro = {
  eyebrow: "Live tracking",
  title: "Follow them in the wild",
  lede: "Three turtles released last year carry satellite tags. Each time they surface, the tag sends a new position.",
  exampleLabel: "Example data",
  note: "Positions and stats come from each turtle’s satellite tag and update when the turtle surfaces. All values shown here are example data.",
};

export const satelliteTracks: SatelliteTrack[] = [
  {
    id: "track-1",
    name: "Tracked turtle 1 (placeholder name)",
    species: "Loggerhead",
    daysAtSea: 212,
    distanceKm: 1840,
    lastUpdate: "2 days ago",
    positions: [
      { lat: 32.74, lng: -16.92 },
      { lat: 32.98, lng: -16.7 },
      { lat: 33.22, lng: -16.42 },
      { lat: 33.48, lng: -16.05 },
      { lat: 33.62, lng: -15.72 },
    ],
  },
  {
    id: "track-2",
    name: "Tracked turtle 2 (placeholder name)",
    species: "Loggerhead",
    daysAtSea: 198,
    distanceKm: 2310,
    lastUpdate: "Today",
    positions: [
      { lat: 32.7, lng: -17.05 },
      { lat: 32.42, lng: -17.48 },
      { lat: 32.12, lng: -17.95 },
      { lat: 31.88, lng: -18.32 },
      { lat: 31.68, lng: -18.62 },
    ],
  },
  {
    id: "track-3",
    name: "Tracked turtle 3 (placeholder name)",
    species: "Green turtle",
    daysAtSea: 176,
    distanceKm: 1120,
    lastUpdate: "5 days ago",
    positions: [
      { lat: 32.76, lng: -16.78 },
      { lat: 32.68, lng: -16.28 },
      { lat: 32.48, lng: -15.92 },
      { lat: 32.28, lng: -15.68 },
      { lat: 32.12, lng: -15.48 },
    ],
  },
];

/** Bounds of the example map, wide enough to hold the tracks and the island. */
export const trackingMapBounds = {
  minLat: 31.35,
  maxLat: 33.95,
  minLng: -19.2,
  maxLng: -14.4,
};

import type { PatientStatus } from "./types";

export type DirectoryPatient = {
  id: string;
  name: string;
  species: string;
  status: PatientStatus;
  summary: string;
  image: string;
  imageAlt: string;
  available: boolean;
};

export const directoryIntro = {
  eyebrow: "Our patients",
  title: "Every patient has a story",
  lede: "Meet the sea turtles currently in our care and follow the ones already back in the ocean. Patient names shown here are placeholders.",
};

export const directoryPatients: DirectoryPatient[] = [
  {
    id: "care-1",
    name: "Patient name (placeholder)",
    species: "Loggerhead",
    status: "in-care",
    summary: "To be released at the end of the year.",
    image: "/images/john-peter.webp",
    imageAlt: "A loggerhead sea turtle swimming in a rehabilitation tank",
    available: true,
  },
  {
    id: "care-2",
    name: "Patient name (placeholder)",
    species: "Loggerhead",
    status: "in-care",
    summary: "Long-term patient — will stay with us for a while.",
    image: "/images/irrequieta.webp",
    imageAlt: "A loggerhead sea turtle lying on a tiled floor during a check",
    available: true,
  },
  {
    id: "care-3",
    name: "Patient name (placeholder)",
    species: "Loggerhead",
    status: "in-care",
    summary: "Recently freed from a fishing net.",
    image: "/images/rescue-3.webp",
    imageAlt: "Hands hold a sea turtle that has just been brought in from the sea",
    available: true,
  },
  {
    id: "released-1",
    name: "Patient name (placeholder)",
    species: "Loggerhead",
    status: "released",
    summary: "Returned to the water this season. The station keeps a short note from release day.",
    image: "/images/release.webp",
    imageAlt: "A person holds a loggerhead above the ocean before letting it go",
    available: false,
  },
  {
    id: "tracked-1",
    name: "Tracked turtle 1 (placeholder name)",
    species: "Loggerhead",
    status: "tracked",
    summary: "Released last year. A satellite tag still sends a position when the turtle surfaces.",
    image: "/images/loggerhead-swimming.webp",
    imageAlt: "A loggerhead swimming at the surface of the open ocean",
    available: true,
  },
  {
    id: "tracked-2",
    name: "Tracked turtle 2 (placeholder name)",
    species: "Loggerhead",
    status: "tracked",
    summary: "Travelling south-west of Madeira. The latest example position arrived today.",
    image: "/images/release-2.webp",
    imageAlt: "A sea turtle at the moment of release",
    available: true,
  },
  {
    id: "tracked-3",
    name: "Tracked turtle 3 (placeholder name)",
    species: "Green turtle",
    status: "tracked",
    summary: "Swimming east of the island. The last example update was five days ago.",
    image: "/images/green-turtle-swimming.webp",
    imageAlt: "A green sea turtle swimming over a rocky seabed",
    available: true,
  },
];

export const patientFilters = [
  { id: "all", label: "All" },
  { id: "in-care", label: "In care" },
  { id: "released", label: "Released" },
  { id: "tracked", label: "Tracked" },
] as const;

export type PatientFilter = (typeof patientFilters)[number]["id"];

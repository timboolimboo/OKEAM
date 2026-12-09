import type { Patient } from "./types";

/**
 * Patient records are placeholders. Names are not real animals.
 * Set `image` to a path such as "/images/patients/aria.jpg" when photos are ready.
 */
export const patients: Patient[] = [
  {
    id: "p01",
    name: "Placeholder name 01",
    species: "Loggerhead",
    status: "in-care",
    summary: "Resting after a tangle. Eating, and gaining strength in a quiet tank.",
    available: true,
    showOnHome: true,
    image: { scene: "turtle", seed: 1 },
    imageAlt: "Placeholder photo of a loggerhead turtle in care",
  },
  {
    id: "p02",
    name: "Placeholder name 02",
    species: "Green",
    status: "released",
    summary: "Healed and returned to the sea. A short note went out on release day.",
    available: false,
    showOnHome: true,
    image: { scene: "release", seed: 2 },
    imageAlt: "Placeholder photo of a released green turtle",
  },
  {
    id: "p03",
    name: "Placeholder name 03",
    species: "Loggerhead",
    status: "tracked",
    summary: "Swimming offshore. We still receive the occasional location ping.",
    available: false,
    showOnHome: true,
    image: { scene: "reel", seed: 3 },
    imageAlt: "Placeholder photo of a tracked loggerhead",
  },
  {
    id: "p04",
    name: "Placeholder name 04",
    species: "Loggerhead",
    status: "in-care",
    summary: "A small shell injury is closing. Spends most of the day resting.",
    available: true,
    showOnHome: false,
    image: { scene: "care", seed: 4 },
    imageAlt: "Placeholder photo of a loggerhead turtle in a tank",
  },
  {
    id: "p05",
    name: "Placeholder name 05",
    species: "Hawksbill",
    status: "in-care",
    summary: "Came in underweight. Now taking food and using both front flippers.",
    available: true,
    showOnHome: false,
    image: { scene: "turtle", seed: 5 },
    imageAlt: "Placeholder photo of a hawksbill turtle in care",
  },
  {
    id: "p06",
    name: "Placeholder name 06",
    species: "Loggerhead",
    status: "in-care",
    summary: "Recovering from a line cut. Calm, and starting to dive in the tank.",
    available: true,
    showOnHome: false,
    image: { scene: "station", seed: 6 },
    imageAlt: "Placeholder photo of a loggerhead recovering",
  },
  {
    id: "p07",
    name: "Placeholder name 07",
    species: "Green",
    status: "in-care",
    summary: "Young and thin on arrival. Gaining weight week by week.",
    available: true,
    showOnHome: false,
    image: { scene: "care", seed: 7 },
    imageAlt: "Placeholder photo of a young green turtle",
  },
  {
    id: "p08",
    name: "Placeholder name 08",
    species: "Loggerhead",
    status: "in-care",
    summary: "Almost ready. Still needs a little more time before the open water.",
    available: true,
    showOnHome: false,
    image: { scene: "release", seed: 8 },
    imageAlt: "Placeholder photo of a loggerhead close to release",
  },
];

export const homePatients = patients.filter((patient) => patient.showOnHome);
export const adoptablePatients = patients.filter((patient) => patient.available);

import type { Patient } from "./types";

/**
 * Patient photos are stand-ins from the sea turtle rehabilitation work on Madeira.
 * John Peter and Irrequieta are the names that travel with those photographs.
 * Swap image paths here when OKEAM’s own patient photos are ready.
 */
export const patients: Patient[] = [
  {
    id: "john-peter",
    name: "John Peter",
    species: "Loggerhead",
    status: "in-care",
    summary: "Resting in a tank, with marks on the shell and a small tag on the carapace. Eating, and still in care.",
    available: true,
    showOnHome: true,
    image: "/images/john-peter.webp",
    imageAlt: "Loggerhead sea turtle John Peter swims in a rehabilitation tank, with a tag on the shell",
  },
  {
    id: "irrequieta",
    name: "Irrequieta",
    species: "Loggerhead",
    status: "in-care",
    summary: "On the table for a careful check. Her shell is drying under the lights while the team looks her over.",
    available: true,
    showOnHome: true,
    image: "/images/irrequieta.webp",
    imageAlt: "Close portrait of loggerhead sea turtle Irrequieta lying on a tiled floor during a check",
  },
  {
    id: "released-loggerhead",
    name: "Released loggerhead",
    species: "Loggerhead",
    status: "released",
    summary: "Held over the water on a calm day, then let go. This turtle has left the station.",
    available: false,
    showOnHome: true,
    image: "/images/release.webp",
    imageAlt: "A person on a boat holds a loggerhead sea turtle above the open ocean, ready for release",
  },
  {
    id: "green-at-sea",
    name: "Green turtle",
    species: "Green",
    status: "tracked",
    summary: "Back over the reef, swimming in open water. We still follow the occasional signal after release.",
    available: false,
    showOnHome: true,
    image: "/images/green-turtle-swimming.webp",
    imageAlt: "A green sea turtle swims away over a rocky seabed in blue-green water",
  },
];

export const homePatients = patients.filter((patient) => patient.showOnHome);
export const adoptablePatients = patients.filter((patient) => patient.available);

import type { Package } from "./types";

export const packages: Package[] = [
  {
    id: "adopt",
    name: "Adopt",
    price: "€30",
    cadence: "One-time",
    description: "Follow one turtle from the tank back toward the sea.",
    features: [
      "A named turtle to follow",
      "Short updates while they heal",
      "A certificate to keep or give",
    ],
    cta: "Adopt",
  },
  {
    id: "adopt-plus",
    name: "Adopt Plus",
    price: "€75",
    cadence: "One-time",
    description: "The same adoption, with a longer story of the recovery.",
    features: [
      "Everything in Adopt",
      "A longer recovery note",
      "Your name at the station (placeholder)",
    ],
    cta: "Adopt Plus",
    featured: true,
  },
  {
    id: "friends",
    name: "Friends of OKEAM",
    price: "€1",
    pricePrefix: "From",
    cadence: "Per month",
    description: "A small monthly gift, shared across every turtle in care.",
    features: [
      "Supports the whole station",
      "A short note each season",
      "Stop whenever you need to",
    ],
    cta: "Become a friend",
  },
];

export const adoptionPackages = packages.filter((item) => item.id !== "friends");
export const friendsPackage = packages.find((item) => item.id === "friends")!;

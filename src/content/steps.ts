import type { Step } from "./types";

export const rehabilitationSteps: Step[] = [
  {
    title: "Rescue",
    text: "Fishers, divers, and people on the beach call when a turtle is in trouble. We bring it in gently.",
    image: { scene: "turtle", seed: 1 },
    imageAlt: "Placeholder image for a sea turtle rescue",
  },
  {
    title: "Treatment",
    text: "A vet checks the injuries. The team feeds, cleans, and watches until strength comes back.",
    image: { scene: "care", seed: 2 },
    imageAlt: "Placeholder image for a turtle in treatment",
  },
  {
    title: "Release",
    text: "When the turtle is ready, we carry it to the water and stay until it swims out.",
    image: { scene: "release", seed: 3 },
    imageAlt: "Placeholder image for a turtle release",
  },
];

export const adoptionSteps: Step[] = [
  {
    title: "Choose a turtle",
    text: "Meet the patients who are open for adoption and pick one to follow.",
  },
  {
    title: "Pick a package",
    text: "Adopt or Adopt Plus. Both are one-time gifts toward that turtle’s care.",
  },
  {
    title: "Follow the journey",
    text: "You receive a certificate and short updates. The pack itself is still a placeholder.",
  },
];

import type { TeamMember } from "./types";

/** Names and portraits stay placeholders until the real team list is ready. */
export const team: TeamMember[] = [
  {
    id: "t1",
    name: "Team member name",
    role: "Veterinary care",
    image: { scene: "portrait", seed: 1 },
    imageAlt: "Placeholder portrait of a team member",
  },
  {
    id: "t2",
    name: "Team member name",
    role: "Rehabilitation",
    image: { scene: "portrait", seed: 2 },
    imageAlt: "Placeholder portrait of a team member",
  },
  {
    id: "t3",
    name: "Team member name",
    role: "Station lead",
    image: { scene: "portrait", seed: 3 },
    imageAlt: "Placeholder portrait of a team member",
  },
  {
    id: "t4",
    name: "Team member name",
    role: "Volunteers",
    image: { scene: "portrait", seed: 4 },
    imageAlt: "Placeholder portrait of a team member",
  },
];

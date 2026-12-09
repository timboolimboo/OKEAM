export type Scene = "turtle" | "care" | "release" | "station" | "portrait" | "reel";

/** A local image path, or a generated placeholder scene. Swap in a path under /public when real photos arrive. */
export type MediaRef = string | { scene: Scene; seed?: number };

export type PatientStatus = "in-care" | "released" | "tracked";

export type Patient = {
  id: string;
  /** Clearly a stand-in until real patient names are supplied. */
  name: string;
  species: string;
  status: PatientStatus;
  summary: string;
  available: boolean;
  showOnHome: boolean;
  image: MediaRef;
  imageAlt: string;
};

export type TeamMember = {
  id: string;
  name: string;
  role: string;
  image: MediaRef;
  imageAlt: string;
};

export type Package = {
  id: string;
  name: string;
  price: string;
  pricePrefix?: string;
  cadence: string;
  description: string;
  features: string[];
  cta: string;
  featured?: boolean;
};

export type FaqEntry = {
  id: string;
  question: string;
  answer: string;
};

export type Partner = {
  id: string;
  name: string;
};

export type Reel = {
  id: string;
  title: string;
  image: MediaRef;
  imageAlt: string;
};

export type Step = {
  title: string;
  text: string;
  image?: MediaRef;
  imageAlt?: string;
};

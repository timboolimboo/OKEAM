export const navLinks = [
  { href: "/about", label: "About" },
  { href: "/rehabilitation", label: "Rehabilitation" },
  { href: "/patients", label: "Patients" },
  { href: "/adopt", label: "Adopt" },
  { href: "/team", label: "Team" },
  { href: "/visit", label: "Visit" },
] as const;

export const legalLinks = [
  { href: "/privacy", label: "Privacy" },
  { href: "/imprint", label: "Imprint" },
] as const;

export const about = {
  title: "An independent NGO with one focus: giving injured sea turtles a second chance.",
  lede: "OKEAM is a registered non-profit on Madeira. When a turtle arrives tangled, weak, or hurt, we give it clean water, veterinary care, and time. Then we take it home to the ocean.",
  image: "/images/team-hero.webp",
  imageAlt: "A carer feeds a sea turtle in a rehabilitation tank at the station",
  features: [
    {
      icon: "heart" as const,
      title: "Welfare first",
      text: "The turtle’s recovery comes before anything we post or ask for.",
    },
    {
      icon: "wave" as const,
      title: "Back to the sea",
      text: "Every stay is aimed at a healthy release, not a long life in a tank.",
    },
    {
      icon: "people" as const,
      title: "Community-powered",
      text: "Adoptions, visits, and monthly gifts keep the station running.",
    },
  ],
};

export const visit = {
  eyebrow: "Visit",
  title: "See rehabilitation up close",
  lede: "The station is small on purpose. We welcome up to 10 visitors a day, so the turtles stay calm.",
  limit: "Max. 10 visitors per day",
  hours: "Ask us which days are open. Groups stay small.",
  cta: "Plan a visit",
  images: {
    main: {
      src: "/images/rehab-station.webp",
      alt: "Outdoor rehabilitation tanks at the sea turtle station",
    },
    side: {
      src: "/images/rehab-tanks.webp",
      alt: "Sea turtles resting in the rehabilitation tanks",
    },
    detail: {
      src: "/images/release.webp",
      alt: "A person holds a sea turtle over the ocean before release",
    },
  },
};

/** Contact details are placeholders. Do not treat them as real. */
export const contact = {
  email: "hello@okeam.example",
  emailNote: "Placeholder email",
  addressNote: "Placeholder address",
  phone: "+000 000 000",
  phoneNote: "Placeholder number",
  address: ["Lido area, Funchal, Madeira"],
};

export const social = {
  handle: "@okeam_seaturtle",
  href: "https://www.instagram.com/okeam_seaturtle/",
  title: "Follow us on social media",
  lede: "Releases, quiet days in the tanks, and the occasional splash.",
};

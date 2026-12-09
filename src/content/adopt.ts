export const adoptHero = {
  eyebrow: "Adopt a turtle",
  title: "Help a sea turtle find its way home.",
  lede: "Choose a patient and follow their recovery. Adoptions fund food, medicine, and the daily work of the station.",
  image: "/images/loggerhead-swimming.webp",
  imageAlt: "A loggerhead sea turtle swims through open water",
  primaryCta: { href: "#turtles", label: "Choose a turtle" },
  secondaryCta: { href: "#gift", label: "Give as a gift" },
};

export const adoptReasons = [
  {
    icon: "turtle" as const,
    title: "Rescue, treatment and release",
    text: "Your gift pays for the path from the first phone call to the day they swim off.",
    image: "/images/rescue-2.webp",
    imageAlt: "A sea turtle is brought in from the water during a rescue",
  },
  {
    icon: "path" as const,
    title: "Follow the journey",
    text: "We share simple updates while your turtle is in care. No noise, just how they are doing.",
    image: "/images/examination.webp",
    imageAlt: "A sea turtle is examined during rehabilitation",
  },
  {
    icon: "heart" as const,
    title: "Support a registered NGO",
    text: "OKEAM is a registered non-profit. Your donation may be tax-deductible, depending on where you live.",
    image: "/images/current-patients.webp",
    imageAlt: "A sea turtle rests on a veterinary imaging table",
  },
];

export const adoptGift = {
  eyebrow: "A gift",
  title: "Perfect as a Christmas gift",
  lede: "Give an adoption in someone else’s name. We will prepare a certificate they can keep. Gift checkout is not connected yet.",
  image: "/images/rehabilitation-2.webp",
  imageAlt: "A sea turtle in care at the rehabilitation station",
  cta: "Give an adoption",
  pattern: "/images/website-banner.webp",
  patternAlt: "A pale pattern of swimming sea turtles",
};

export const adoptClosing = {
  title: "Ready to help a turtle home?",
  lede: "Choose a patient, or support every turtle in care.",
};

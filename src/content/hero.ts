/**
 * Home hero background.
 *
 * To swap the film, replace the files in /public/video or change the paths
 * below. See the "Hero video" section of the README for the ffmpeg command
 * that rebuilds the lighter mobile file.
 */
export const heroMedia = {
  src: "/video/hero.mp4",
  mobileSrc: "/video/hero-mobile.mp4",
  poster: "/video/hero-poster.jpg",
} as const;

export const heroContent = {
  eyebrow: "OKEAM · Madeira",
  title: "Every turtle deserves a way back to the sea.",
  lede: "Injured sea turtles find a quiet place to heal here. When they are strong enough, we carry them back to the water.",
  primaryCta: { href: "/adopt", label: "Adopt a turtle" },
  secondaryCta: { href: "/#visit", label: "Visit the station" },
} as const;

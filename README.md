# OKEAM

Website foundation for [OKEAM](https://www.instagram.com/okeam_seaturtle/), a registered NGO on Madeira that rescues and rehabilitates sea turtles.

Two public pages, no backend, and no payment provider. Content, photos, and the hero film are meant to be swapped later without restructuring the app.

## Pages

| Route | What it is |
| --- | --- |
| `/` | Home: hero, about, rehabilitation, patients, packages, team, visit, partners, social, footer |
| `/adopt` | Adopt a turtle: why, three steps, packages, patients, gift, Friends of OKEAM, FAQ |
| `/checkout` | Placeholder only. Adopt, gift, and monthly buttons land here. Nothing is charged. |

## Run it

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

```bash
npm run build   # production build
npm run start   # serve the production build
npm run lint
```

The app is a Next.js App Router project (TypeScript, Tailwind CSS). It deploys on Vercel with the default Next.js preset, and on Netlify with the included `netlify.toml` (`next build`, publish `.next`). Netlify’s Next.js runtime is applied automatically. There are no environment variables.

## Where things live

```
src/app/                  routes and global styles
src/components/           Logo, Button, cards, carousel, nav, footer, hero video
src/content/              typed copy and records — edit these first
public/logo.svg           colour logo (turtle, tern, and wordmark on the blob)
public/logo-white.svg     same line art in white, blob hidden, for #59a9c4 surfaces
public/shape.svg          blob mask used by ImageBlob
public/video/             hero film, mobile cut, and poster
```

Design tokens (white, brand `#59a9c4`, the ocean scale, neutrals, and sand) are CSS variables in `src/app/globals.css`, and Tailwind utilities read those same variables. Headings use Sora. Body text uses DM Sans.

### Components

`Logo` (`color` or `white`), `Button` (`primary`, `secondary`, `on-dark`, `dark`), `StatusBadge`, `ImageBlob`, `PatientCard`, `StepCard`, `PackageCard` (default and featured), `TeamCard`, `PartnerLogo`, `VideoCard`, `Carousel`, `SectionHeader`, `FeatureCard`, `FaqItem`, `Navigation`, `Footer`, and `HeroVideo`.

The featured package card and the footer use exactly `#59a9c4` with white text and the white logo.

## Swap the content

All stand-in copy is marked as a placeholder: patient names, team members, partners, contact details, and photos.

| File | Replace |
| --- | --- |
| `src/content/patients.ts` | Patients, status, adoption availability |
| `src/content/team.ts` | Team names and roles |
| `src/content/packages.ts` | Adopt, Adopt Plus, Friends of OKEAM |
| `src/content/faq.ts` | Questions on the adopt page |
| `src/content/partners.ts` | Partner names |
| `src/content/reels.ts` | Social cards (they link to the Instagram profile) |
| `src/content/steps.ts` | Rescue / treatment / release, and the three adoption steps |
| `src/content/site.ts` | Navigation, about, visit, contact, social handle |
| `src/content/hero.ts` | Hero headline and video paths |

### Photos

Cards render `Media` from `src/components/PlaceholderImage.tsx`. Today each record points at a generated ocean-colour scene:

```ts
image: { scene: "turtle", seed: 1 }
```

When a real photo is ready, put the file in `public/images/` and point the record at it:

```ts
image: "/images/patients/placeholder-name-01.jpg"
```

`imageAlt` stays next to that field. Do not hotlink photos.

`ImageBlob` masks its children with `public/shape.svg` (the hero and about shapes from the design).

## Hero video

The home hero is a full-width header. The headline and buttons sit on a dark gradient so they stay readable. The old blob photo is not used in the hero; blob photos remain in the about, visit, and adopt sections.

Paths live in one place, `src/content/hero.ts`:

| Key | File | Role |
| --- | --- | --- |
| `src` | `public/video/hero.mp4` | Desktop film (the file supplied for the site) |
| `mobileSrc` | `public/video/hero-mobile.mp4` | Lighter file for narrow screens |
| `poster` | `public/video/hero-poster.jpg` | Ocean-colour poster |

To replace the film later:

1. Drop the new file at `public/video/hero.mp4` (or change `src` if the filename changes).
2. Replace `public/video/hero-poster.jpg` if the fallback colour or frame should change. A flat ocean-colour image is enough.
3. Rebuild the mobile file so phones do not download the full film:

```bash
ffmpeg -y -i public/video/hero.mp4 \
  -an -vf "scale=854:-2" \
  -c:v libx264 -profile:v main -pix_fmt yuv420p -crf 30 -preset medium \
  -movflags +faststart \
  public/video/hero-mobile.mp4
```

The player is `autoPlay`, `muted`, `loop`, and `playsInline`, with `object-fit: cover`. Narrow screens use the mobile file and `preload="metadata"`. Wider screens preload the full file. If the visitor has `prefers-reduced-motion: reduce` (or the browser’s data-saver flag), the page shows the poster and does not start the video. A pause control sits on the hero for everyone else.

## Payments

Adopt, gift, and Friends of OKEAM buttons go to `/checkout` with the package (and patient, when there is one) in the query string. The page explains that checkout is not connected. Wire a provider there later — look for the `TODO` on that page.

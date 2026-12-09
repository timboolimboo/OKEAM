import { Icon } from "@/components/Icons";
import { Media } from "@/components/PlaceholderImage";
import type { Reel } from "@/content/types";
import { social } from "@/content/site";

export function VideoCard({ reel }: { reel: Reel }) {
  return (
    <article data-carousel-item className="relative aspect-[9/16] w-[11.25rem] shrink-0 snap-start overflow-hidden rounded-3xl bg-ocean-800 sm:w-[13rem]">
      <Media image={reel.image} alt="" className="absolute inset-0" showChip={false} />
      <div className="absolute inset-0 bg-gradient-to-t from-ocean-900/80 via-ocean-900/10 to-ocean-900/15" />
      <div className="absolute left-1/2 top-[42%] grid h-12 w-12 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white text-ocean-800">
        <Icon name="play" className="ml-0.5" />
      </div>
      <p className="absolute inset-x-3 bottom-3 text-sm font-medium leading-snug text-white">{reel.title}</p>
      <a
        href={social.href}
        target="_blank"
        rel="noopener noreferrer"
        className="absolute inset-0"
        aria-label={`${reel.title}. Placeholder reel. Watch @okeam_seaturtle on Instagram. Opens in a new tab.`}
      />
    </article>
  );
}

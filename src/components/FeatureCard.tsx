import { Icon } from "@/components/Icons";
import { Media } from "@/components/PlaceholderImage";
import type { MediaRef } from "@/content/types";
import { cn } from "@/lib/cn";

export function FeatureCard({
  icon,
  title,
  text,
  image,
  imageAlt,
  className,
}: {
  icon: "heart" | "wave" | "people" | "gift" | "turtle" | "path";
  title: string;
  text: string;
  image?: MediaRef;
  imageAlt?: string;
  className?: string;
}) {
  return (
    <article className={cn("overflow-hidden rounded-3xl bg-ocean-50", className)}>
      {image ? (
        <div className="relative aspect-[16/10] bg-ocean-100">
          <Media image={image} alt={imageAlt ?? title} sizes="(max-width: 768px) 100vw, 30vw" />
        </div>
      ) : null}
      <div className="p-6">
        <span className="grid h-11 w-11 place-items-center rounded-full bg-white text-ocean-700">
          <Icon name={icon} />
        </span>
        <h3 className="mt-4 font-heading text-lg font-medium text-ink">{title}</h3>
        <p className="mt-2 text-sm leading-relaxed text-neutral-700">{text}</p>
      </div>
    </article>
  );
}

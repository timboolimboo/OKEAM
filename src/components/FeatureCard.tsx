import { Icon } from "@/components/Icons";
import { cn } from "@/lib/cn";

export function FeatureCard({
  icon,
  title,
  text,
  className,
}: {
  icon: "heart" | "wave" | "people" | "gift" | "turtle" | "path";
  title: string;
  text: string;
  className?: string;
}) {
  return (
    <article className={cn("rounded-3xl bg-ocean-50 p-6", className)}>
      <span className="grid h-11 w-11 place-items-center rounded-full bg-white text-ocean-700">
        <Icon name={icon} />
      </span>
      <h3 className="mt-4 font-heading text-lg font-medium text-ink">{title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-neutral-700">{text}</p>
    </article>
  );
}

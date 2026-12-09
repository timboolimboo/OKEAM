import { Media } from "@/components/PlaceholderImage";
import type { Step } from "@/content/types";
import { cn } from "@/lib/cn";

export function StepCard({
  step,
  index,
  variant = "media",
}: {
  step: Step;
  index: number;
  variant?: "media" | "numbered";
}) {
  if (variant === "numbered" || !step.image) {
    return (
      <article className="rounded-3xl border border-neutral-200 bg-white p-6">
        <p className="font-heading text-sm font-semibold tracking-[0.16em] text-ocean-600">
          {String(index + 1).padStart(2, "0")}
        </p>
        <h3 className="mt-3 font-heading text-xl font-medium text-ink">{step.title}</h3>
        <p className="mt-2 text-sm leading-relaxed text-neutral-700">{step.text}</p>
      </article>
    );
  }

  return (
    <article className="flex h-full flex-col">
      <div className={cn("relative aspect-[4/3] overflow-hidden rounded-3xl bg-ocean-100")}>
        <Media image={step.image} alt={step.imageAlt ?? step.title} className="absolute inset-0" />
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ocean-900/85 via-ocean-900/35 to-transparent p-5">
          <h3 className="font-heading text-2xl font-medium text-white">{step.title}</h3>
        </div>
      </div>
      <p className="px-1 pt-4 text-sm leading-relaxed text-neutral-700">{step.text}</p>
    </article>
  );
}

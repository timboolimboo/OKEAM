import { Button } from "@/components/Button";
import { Icon } from "@/components/Icons";
import type { Package } from "@/content/types";
import { checkoutHref } from "@/lib/checkout";
import { cn } from "@/lib/cn";

export function PackageCard({
  pack,
  intent = "adopt",
  patientId,
}: {
  pack: Package;
  intent?: "adopt" | "friend" | "gift";
  patientId?: string;
}) {
  const featured = Boolean(pack.featured);
  return (
    <article
      className={cn(
        "flex h-full flex-col rounded-3xl p-6 md:p-7",
        featured ? "on-brand bg-brand text-white shadow-[var(--shadow-card)]" : "border border-neutral-200 bg-white text-ink",
      )}
    >
      <div className="flex items-center justify-between gap-3">
        <h3 className="font-heading text-lg font-medium">{pack.name}</h3>
        {featured ? (
          <span className="rounded-full bg-white/20 px-2.5 py-1 text-xs font-semibold tracking-wide">Most chosen</span>
        ) : null}
      </div>
      <p className="mt-5 font-heading text-5xl font-medium tracking-tight">
        {pack.pricePrefix ? (
          <span className={cn("mr-2 align-middle text-base font-medium", featured ? "text-white/85" : "text-neutral-700")}>
            {pack.pricePrefix}
          </span>
        ) : null}
        {pack.price}
      </p>
      <p className={cn("mt-1 text-sm", featured ? "text-white/85" : "text-neutral-700")}>{pack.cadence}</p>
      <p className={cn("mt-4 text-sm leading-relaxed", featured ? "text-white/95" : "text-neutral-700")}>{pack.description}</p>
      <ul className="mt-5 flex flex-1 flex-col gap-2.5 text-sm">
        {pack.features.map((feature) => (
          <li key={feature} className="flex gap-2">
            <Icon name="check" className={cn("mt-0.5 h-4 w-4 shrink-0", featured ? "text-white" : "text-ocean-600")} />
            <span>{feature}</span>
          </li>
        ))}
      </ul>
      <Button
        href={checkoutHref({
          packageId: pack.id,
          patientId,
          intent: pack.id === "friends" ? "friend" : intent,
        })}
        variant={featured ? "on-dark" : "primary"}
        className="mt-7 w-full"
      >
        {pack.cta}
      </Button>
    </article>
  );
}

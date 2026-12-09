import { cn } from "@/lib/cn";

export function SectionHeader({
  eyebrow,
  title,
  lede,
  align = "left",
  id,
}: {
  eyebrow?: string;
  title: string;
  lede?: string;
  align?: "left" | "center";
  id?: string;
}) {
  return (
    <div className={cn(align === "center" ? "mx-auto max-w-2xl text-center" : "max-w-2xl")}>
      {eyebrow ? (
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-ocean-700">{eyebrow}</p>
      ) : null}
      <h2
        id={id}
        className={cn(
          "font-heading text-3xl font-medium tracking-tight text-ink md:text-4xl",
          eyebrow && "mt-3",
        )}
      >
        {title}
      </h2>
      {lede ? <p className="mt-4 text-base leading-relaxed text-neutral-700 md:text-lg">{lede}</p> : null}
    </div>
  );
}

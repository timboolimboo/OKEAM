import { Button } from "@/components/Button";
import { Container } from "@/components/Container";

export function ClosingCta({
  title,
  lede,
  primaryHref,
  primaryLabel,
  secondaryHref,
  secondaryLabel,
}: {
  title: string;
  lede: string;
  primaryHref: string;
  primaryLabel: string;
  secondaryHref?: string;
  secondaryLabel?: string;
}) {
  return (
    <section className="bg-ocean-50 py-16 md:py-24">
      <Container className="text-center">
        <h2 className="font-heading text-3xl font-medium tracking-tight text-ink md:text-4xl">{title}</h2>
        <p className="mx-auto mt-4 max-w-xl text-neutral-700">{lede}</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Button href={primaryHref}>{primaryLabel}</Button>
          {secondaryHref && secondaryLabel ? (
            <Button href={secondaryHref} variant="secondary">
              {secondaryLabel}
            </Button>
          ) : null}
        </div>
      </Container>
    </section>
  );
}

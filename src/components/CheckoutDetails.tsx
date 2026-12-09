"use client";

import { useSearchParams } from "next/navigation";
import { Button } from "@/components/Button";
import { Container } from "@/components/Container";
import { packages } from "@/content/packages";
import { patients } from "@/content/patients";

const intentCopy: Record<string, string> = {
  adopt: "Adoption",
  gift: "Gift adoption",
  friend: "Friends of OKEAM",
};

export function CheckoutDetails() {
  const params = useSearchParams();
  const pack = packages.find((item) => item.id === params.get("package"));
  const patient = patients.find((item) => item.id === params.get("patient"));
  const intentKey = params.get("intent");
  const intent = intentKey ? intentCopy[intentKey] : undefined;

  return (
    <Container className="py-20 md:py-28">
      <div className="mx-auto max-w-2xl">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-ocean-700">Placeholder</p>
        <h1 className="mt-3 font-heading text-4xl font-medium tracking-tight text-ink">Payments are not connected yet</h1>
        <p className="mt-4 text-base leading-relaxed text-neutral-700">
          This page stands in for checkout. Nothing is charged, and no donation is recorded.
        </p>
        <p className="mt-2 text-sm text-neutral-700">TODO: connect a payment provider.</p>

        <dl className="mt-8 divide-y divide-neutral-200 rounded-3xl border border-neutral-200">
          <Row label="Intention" value={intent ?? "Not specified"} />
          <Row
            label="Package"
            value={
              pack
                ? `${pack.name} · ${pack.pricePrefix ? `${pack.pricePrefix} ` : ""}${pack.price}`
                : "Not specified"
            }
          />
          <Row label="Turtle" value={patient ? `${patient.name} (${patient.species})` : "Not chosen"} />
        </dl>

        <div className="mt-8 flex flex-wrap gap-3">
          <Button href="/adopt">Back to adoptions</Button>
          <Button href="/" variant="secondary">
            Back home
          </Button>
        </div>
      </div>
    </Container>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="grid gap-1 px-5 py-4 sm:grid-cols-3">
      <dt className="text-sm font-medium text-neutral-700">{label}</dt>
      <dd className="text-sm text-ink sm:col-span-2">{value}</dd>
    </div>
  );
}

import type { Metadata } from "next";
import { ClosingCta } from "@/components/ClosingCta";
import { Container } from "@/components/Container";
import { PageHero } from "@/components/PageHero";
import { SectionHeader } from "@/components/SectionHeader";
import { StepCard } from "@/components/StepCard";
import { rehabilitationPage } from "@/content/pages";
import { rehabilitationSteps } from "@/content/steps";

export const metadata: Metadata = {
  title: rehabilitationPage.title,
  description: rehabilitationPage.description,
};

const day = [
  {
    title: "Morning check",
    text: "Each tank is looked over. Appetite, swimming, and the shell tell us how the night went.",
  },
  {
    title: "Food and quiet",
    text: "Turtles that are eating get a calm feed. The rest of the day is rest, clean water, and not much noise.",
  },
  {
    title: "The vet’s call",
    text: "Injuries are checked on the days that need it. Nothing is rushed toward a release date.",
  },
];

export default function RehabilitationPage() {
  return (
    <>
      <PageHero
        eyebrow={rehabilitationPage.eyebrow}
        title={rehabilitationPage.headline}
        lede={rehabilitationPage.lede}
        image={rehabilitationPage.image}
        imageAlt={rehabilitationPage.imageAlt}
      />
      <section className="bg-ocean-50 py-16 md:py-24">
        <Container>
          <SectionHeader title="Three steps, one aim" lede="Every turtle follows the same path back to the sea." />
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {rehabilitationSteps.map((step, index) => (
              <StepCard key={step.title} step={step} index={index} />
            ))}
          </div>
        </Container>
      </section>
      <section className="py-16 md:py-24">
        <Container>
          <SectionHeader title="A day at the station" lede="Quiet on purpose. The turtles set the pace." />
          <ol className="mt-10 grid gap-5 md:grid-cols-3">
            {day.map((item, index) => (
              <li key={item.title} className="rounded-3xl border border-neutral-200 p-6">
                <p className="font-heading text-sm font-semibold tracking-[0.16em] text-ocean-600">
                  {String(index + 1).padStart(2, "0")}
                </p>
                <h3 className="mt-3 font-heading text-xl font-medium text-ink">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-neutral-700">{item.text}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>
      <ClosingCta
        title="See it for yourself"
        lede="Visits stay small — no more than 10 people a day."
        primaryHref="/visit"
        primaryLabel="Plan a visit"
        secondaryHref="/patients"
        secondaryLabel="Meet the patients"
      />
    </>
  );
}

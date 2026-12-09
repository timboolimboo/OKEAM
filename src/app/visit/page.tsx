import type { Metadata } from "next";
import { ClosingCta } from "@/components/ClosingCta";
import { Container } from "@/components/Container";
import { Media } from "@/components/PlaceholderImage";
import { PageHero } from "@/components/PageHero";
import { SectionHeader } from "@/components/SectionHeader";
import { visitPage } from "@/content/pages";
import { visit } from "@/content/site";

export const metadata: Metadata = {
  title: visitPage.title,
  description: visitPage.description,
};

const plan = [
  { title: "Write first", text: "Tell us the day you hope to come and how many people are with you." },
  { title: "We keep it small", text: "No more than 10 visitors a day, so the turtles are not crowded." },
  { title: "A quiet hour", text: "You see the tanks, hear how a rescue works, and leave the turtles to rest." },
];

export default function VisitPage() {
  return (
    <>
      <PageHero eyebrow={visitPage.eyebrow} title={visitPage.headline} lede={visitPage.lede} image={visitPage.image} imageAlt={visitPage.imageAlt}>
        <p className="inline-flex rounded-full bg-ocean-50 px-3 py-1 text-sm font-medium text-ocean-800">{visitPage.limit}</p>
      </PageHero>
      <section className="bg-ocean-50 py-16 md:py-24">
        <Container>
          <SectionHeader title="The station" lede={visit.hours} />
          <div className="mt-10 grid gap-4 md:grid-cols-2">
            <div className="relative aspect-[4/3] overflow-hidden rounded-3xl bg-ocean-100">
              <Media image={visit.images.side.src} alt={visit.images.side.alt} sizes="(max-width: 768px) 100vw, 50vw" />
            </div>
            <div className="relative aspect-[4/3] overflow-hidden rounded-3xl bg-ocean-100">
              <Media image={visit.images.detail.src} alt={visit.images.detail.alt} sizes="(max-width: 768px) 100vw, 50vw" />
            </div>
          </div>
        </Container>
      </section>
      <section className="py-16 md:py-24">
        <Container>
          <SectionHeader title="How a visit works" />
          <ol className="mt-10 grid gap-5 md:grid-cols-3">
            {plan.map((item, index) => (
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
        title="Ask for a day"
        lede="The address and hours below are still placeholders. Send a note and we will answer when visits open."
        primaryHref="/contact"
        primaryLabel="Contact the station"
        secondaryHref="/patients"
        secondaryLabel="See the patients"
      />
    </>
  );
}

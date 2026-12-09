import type { Metadata } from "next";
import { ClosingCta } from "@/components/ClosingCta";
import { Container } from "@/components/Container";
import { PageHero } from "@/components/PageHero";
import { SectionHeader } from "@/components/SectionHeader";
import { about } from "@/content/site";
import { aboutPage } from "@/content/pages";

export const metadata: Metadata = {
  title: aboutPage.title,
  description: aboutPage.description,
};

export default function AboutPage() {
  return (
    <>
      <PageHero eyebrow={aboutPage.eyebrow} title={aboutPage.headline} lede={aboutPage.lede} image={aboutPage.image} imageAlt={aboutPage.imageAlt} />
      <section className="bg-ocean-50 py-16 md:py-24">
        <Container>
          <SectionHeader title="What guides the work" lede="Three ideas shape every day at the station." />
          <ul className="mt-10 grid gap-5 md:grid-cols-3">
            {about.features.map((feature) => (
              <li key={feature.title} className="rounded-3xl bg-white p-6">
                <h3 className="font-heading text-lg font-medium text-ink">{feature.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-neutral-700">{feature.text}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>
      <section className="py-16 md:py-24">
        <Container className="max-w-3xl">
          <SectionHeader
            title="A registered NGO on Madeira"
            lede="OKEAM exists to rehabilitate sea turtles and return them to the ocean. Adoptions and visits keep the tanks running. We do not keep turtles as a display."
          />
        </Container>
      </section>
      <ClosingCta
        title="Ready to help a turtle home?"
        lede="Adopt a patient, or come and see the station."
        primaryHref="/adopt"
        primaryLabel="Adopt a turtle"
        secondaryHref="/visit"
        secondaryLabel="Plan a visit"
      />
    </>
  );
}

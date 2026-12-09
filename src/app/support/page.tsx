import type { Metadata } from "next";
import Link from "next/link";
import { ClosingCta } from "@/components/ClosingCta";
import { Container } from "@/components/Container";
import { PackageCard } from "@/components/PackageCard";
import { PageHero } from "@/components/PageHero";
import { SectionHeader } from "@/components/SectionHeader";
import { packages } from "@/content/packages";
import { supportPage } from "@/content/pages";

export const metadata: Metadata = {
  title: supportPage.title,
  description: supportPage.description,
};

const ways = [
  { title: "Adopt a turtle", text: "Follow one patient from the tank to the sea. Adopt is €30. Adopt Plus is €75.", href: "/adopt" },
  { title: "Friends of OKEAM", text: "From €1 a month, shared across every turtle in care, not just one.", href: "/adopt#friends" },
  { title: "Visit", text: "Come in a small group. Ten visitors a day is the limit, so the turtles stay calm.", href: "/visit" },
];

export default function SupportPage() {
  return (
    <>
      <PageHero
        eyebrow={supportPage.eyebrow}
        title={supportPage.headline}
        lede={supportPage.lede}
        image={supportPage.image}
        imageAlt={supportPage.imageAlt}
      />
      <section className="bg-ocean-50 py-16 md:py-24">
        <Container>
          <SectionHeader title="Three ways to help" />
          <ul className="mt-10 grid gap-5 md:grid-cols-3">
            {ways.map((way) => (
              <li key={way.title} className="rounded-3xl bg-white p-6">
                <h3 className="font-heading text-xl font-medium text-ink">{way.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-neutral-700">{way.text}</p>
                <Link href={way.href} className="mt-4 inline-block text-sm font-semibold text-ocean-700 underline-offset-4 hover:underline">
                  {way.title}
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </section>
      <section className="py-16 md:py-24">
        <Container>
          <SectionHeader title="The packages" lede="Payments are not connected yet. The buttons open a placeholder checkout." align="center" />
          <div className="mt-10 grid items-stretch gap-6 lg:grid-cols-3">
            {packages.map((pack) => (
              <PackageCard key={pack.id} pack={pack} />
            ))}
          </div>
        </Container>
      </section>
      <ClosingCta
        title="Start with one turtle"
        lede="Or give a little each month and support the whole station."
        primaryHref="/adopt"
        primaryLabel="Adopt a turtle"
        secondaryHref="/contact"
        secondaryLabel="Ask a question"
      />
    </>
  );
}

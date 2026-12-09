import type { Metadata } from "next";
import { Container } from "@/components/Container";
import { privacyPage } from "@/content/pages";

export const metadata: Metadata = {
  title: privacyPage.title,
  description: privacyPage.description,
};

export default function PrivacyPage() {
  return (
    <section className="py-16 md:py-24">
      <Container className="max-w-3xl">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-ocean-700">Placeholder</p>
        <h1 className="mt-3 font-heading text-4xl font-medium tracking-tight text-ink">{privacyPage.headline}</h1>
        <p className="mt-5 text-lg text-neutral-700">{privacyPage.lede}</p>
        <div className="mt-8 space-y-4 text-base leading-relaxed text-neutral-700">
          <p>The OKEAM website does not take payments and does not store messages from the contact form or the email signup. Both are placeholders.</p>
          <p>When a real policy is written it will say what is collected, why, and how long it is kept. Until then, do not send personal details you need kept private.</p>
          <p>Photos on the site are stand-ins for rehabilitation on Madeira. Patient names marked as placeholders are not a public register.</p>
        </div>
      </Container>
    </section>
  );
}

import type { Metadata } from "next";
import { ContactForm } from "@/components/ContactForm";
import { Container } from "@/components/Container";
import { PageHero } from "@/components/PageHero";
import { contactPage } from "@/content/pages";
import { contact, social } from "@/content/site";

export const metadata: Metadata = {
  title: contactPage.title,
  description: contactPage.description,
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow={contactPage.eyebrow}
        title={contactPage.headline}
        lede={contactPage.lede}
        image={contactPage.image}
        imageAlt={contactPage.imageAlt}
      />
      <section className="bg-ocean-50 py-16 md:py-24">
        <Container className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.8fr)]">
          <ContactForm />
          <address className="not-italic">
            <h2 className="font-heading text-2xl font-medium text-ink">Station</h2>
            <p className="mt-4 text-sm leading-relaxed text-neutral-700">
              {contact.address.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
              <span className="mt-1 block text-xs">{contact.addressNote}</span>
            </p>
            <p className="mt-4 text-sm text-neutral-700">
              <a className="font-medium text-ocean-700 underline-offset-4 hover:underline" href={`mailto:${contact.email}`}>
                {contact.email}
              </a>
              <span className="mt-1 block text-xs">{contact.emailNote}</span>
            </p>
            <p className="mt-4 text-sm text-neutral-700">
              {contact.phone}
              <span className="mt-1 block text-xs">{contact.phoneNote}</span>
            </p>
            <p className="mt-4 text-sm">
              <a className="font-medium text-ocean-700 underline-offset-4 hover:underline" href={social.href} target="_blank" rel="noopener noreferrer">
                {social.handle} on Instagram
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </p>
          </address>
        </Container>
      </section>
    </>
  );
}

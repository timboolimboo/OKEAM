import type { Metadata } from "next";
import { Container } from "@/components/Container";
import { imprintPage } from "@/content/pages";
import { contact } from "@/content/site";

export const metadata: Metadata = {
  title: imprintPage.title,
  description: imprintPage.description,
};

export default function ImprintPage() {
  return (
    <section className="py-16 md:py-24">
      <Container className="max-w-3xl">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-ocean-700">Placeholder</p>
        <h1 className="mt-3 font-heading text-4xl font-medium tracking-tight text-ink">{imprintPage.headline}</h1>
        <p className="mt-5 text-lg text-neutral-700">{imprintPage.lede}</p>
        <dl className="mt-8 space-y-4 text-base text-neutral-700">
          <div>
            <dt className="font-medium text-ink">Name</dt>
            <dd>OKEAM — registered NGO on Madeira. Registration details to be added.</dd>
          </div>
          <div>
            <dt className="font-medium text-ink">Address</dt>
            <dd>
              {contact.address.join(", ")}. {contact.addressNote}.
            </dd>
          </div>
          <div>
            <dt className="font-medium text-ink">Contact</dt>
            <dd>
              {contact.email} ({contact.emailNote}). {contact.phone} ({contact.phoneNote}).
            </dd>
          </div>
        </dl>
      </Container>
    </section>
  );
}

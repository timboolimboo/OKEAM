import type { Metadata } from "next";
import { ClosingCta } from "@/components/ClosingCta";
import { Container } from "@/components/Container";
import { PageHero } from "@/components/PageHero";
import { SectionHeader } from "@/components/SectionHeader";
import { TeamCard } from "@/components/TeamCard";
import { teamPage } from "@/content/pages";
import { team } from "@/content/team";

export const metadata: Metadata = {
  title: teamPage.title,
  description: teamPage.description,
};

export default function TeamPage() {
  return (
    <>
      <PageHero eyebrow={teamPage.eyebrow} title={teamPage.headline} lede={teamPage.lede} image={teamPage.image} imageAlt={teamPage.imageAlt} />
      <section className="bg-ocean-50 py-16 md:py-24">
        <Container>
          <SectionHeader title="Who is here" lede="Roles are real kinds of work. The names are still placeholders." />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {team.map((member) => (
              <TeamCard key={member.id} member={member} />
            ))}
          </div>
        </Container>
      </section>
      <section className="py-16 md:py-24">
        <Container className="max-w-3xl">
          <SectionHeader
            title="Volunteers keep the day moving"
            lede="Feeds, tank cleans, and release days take more hands than the core team has. If you want to help, write to us. Volunteer details are not open on this page yet."
          />
        </Container>
      </section>
      <ClosingCta
        title="Want to lend a hand?"
        lede="Send a note. We will reply when the volunteer list is ready."
        primaryHref="/contact"
        primaryLabel="Contact the station"
        secondaryHref="/support"
        secondaryLabel="Other ways to help"
      />
    </>
  );
}

import { Button } from "@/components/Button";
import { Carousel } from "@/components/Carousel";
import { Container } from "@/components/Container";
import { HeroVideo } from "@/components/HeroVideo";
import { Icon } from "@/components/Icons";
import { ImageBlob } from "@/components/ImageBlob";
import { Media } from "@/components/PlaceholderImage";
import { PackageCard } from "@/components/PackageCard";
import { PartnerLogo } from "@/components/PartnerLogo";
import { PatientCard } from "@/components/PatientCard";
import { SectionHeader } from "@/components/SectionHeader";
import { StepCard } from "@/components/StepCard";
import { TeamCard } from "@/components/TeamCard";
import { VideoCard } from "@/components/VideoCard";
import { heroContent } from "@/content/hero";
import { packages } from "@/content/packages";
import { partners } from "@/content/partners";
import { homePatients } from "@/content/patients";
import { reels } from "@/content/reels";
import { about, social, visit } from "@/content/site";
import { rehabilitationSteps } from "@/content/steps";
import { team } from "@/content/team";

export default function HomePage() {
  return (
    <>
      <section className="on-brand relative isolate min-h-[88vh] overflow-hidden md:min-h-[78vh]" aria-labelledby="hero-title">
        <HeroVideo />
        <Container className="relative z-10 flex min-h-[88vh] items-end pb-16 pt-16 md:min-h-[78vh] md:items-center md:py-24">
          <div className="hero-copy max-w-xl">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-white/85">{heroContent.eyebrow}</p>
            <h1
              id="hero-title"
              className="mt-4 font-heading text-4xl font-medium leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-6xl"
            >
              {heroContent.title}
            </h1>
            <p className="mt-5 max-w-md text-base leading-relaxed text-white md:text-lg">{heroContent.lede}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button href={heroContent.primaryCta.href} variant="on-dark">
                {heroContent.primaryCta.label}
              </Button>
              <Button href={heroContent.secondaryCta.href} variant="secondary" surface="dark">
                {heroContent.secondaryCta.label}
              </Button>
            </div>
          </div>
        </Container>
      </section>

      <section id="about" className="scroll-mt-24 py-16 md:py-24">
        <Container className="grid items-center gap-12 md:grid-cols-2">
          <ImageBlob>
            <Media image={about.image} alt={about.imageAlt} sizes="(max-width: 768px) 100vw, 50vw" />
          </ImageBlob>
          <div>
            <SectionHeader title={about.title} lede={about.lede} />
            <ul className="mt-8 space-y-5">
              {about.features.map((feature) => (
                <li key={feature.title} className="flex gap-4">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-ocean-50 text-ocean-700">
                    <Icon name={feature.icon} />
                  </span>
                  <span>
                    <span className="block font-heading text-base font-medium text-ink">{feature.title}</span>
                    <span className="mt-1 block text-sm leading-relaxed text-neutral-700">{feature.text}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      <section id="rehabilitation" className="scroll-mt-24 bg-ocean-50 py-16 md:py-24">
        <Container>
          <SectionHeader
            eyebrow="The journey"
            title="From net to open ocean"
            lede="Rescue, treatment, and release. The same calm path for every turtle in our care."
          />
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {rehabilitationSteps.map((step, index) => (
              <StepCard key={step.title} step={step} index={index} />
            ))}
          </div>
        </Container>
      </section>

      <section id="patients" className="scroll-mt-24 py-16 md:py-24">
        <Container>
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeader
              eyebrow="Patients"
              title="Turtles in our care"
              lede="John Peter and Irrequieta are still healing. Others have already gone back to the sea."
            />
            <Button href="/adopt" variant="secondary">
              See adoptions
            </Button>
          </div>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {homePatients.map((patient) => (
              <PatientCard key={patient.id} patient={patient} />
            ))}
          </div>
        </Container>
      </section>

      <section id="support" className="scroll-mt-24 bg-neutral-50 py-16 md:py-24">
        <Container>
          <SectionHeader
            eyebrow="Support"
            title="Be part of the journey back to the sea"
            lede="Adopt a turtle, or give a little each month. Every gift is for food, medicine, and the station."
          />
          <div className="mt-10 grid items-stretch gap-6 lg:grid-cols-3">
            {packages.map((pack) => (
              <PackageCard key={pack.id} pack={pack} />
            ))}
          </div>
        </Container>
      </section>

      <section id="team" className="scroll-mt-24 py-16 md:py-24">
        <Container>
          <SectionHeader
            eyebrow="The team"
            title="The people behind every recovery"
            lede="Names and portraits are placeholders until the team list is ready."
          />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {team.map((member) => (
              <TeamCard key={member.id} member={member} />
            ))}
          </div>
        </Container>
      </section>

      <section id="visit" className="scroll-mt-24 bg-ocean-50 py-16 md:py-24">
        <Container>
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <SectionHeader eyebrow={visit.eyebrow} title={visit.title} lede={visit.lede} />
              <p className="mt-5 inline-flex rounded-full bg-white px-3 py-1 text-sm font-medium text-ocean-800">
                {visit.limit}
              </p>
              <p className="mt-3 text-sm text-neutral-700">{visit.hours}</p>
              <Button href="#contact" variant="primary" className="mt-6">
                {visit.cta}
              </Button>
            </div>
            <div className="grid grid-cols-5 gap-4 lg:col-span-7">
              <ImageBlob className="col-span-5 sm:col-span-3 sm:row-span-2">
                <Media image={visit.images.main.src} alt={visit.images.main.alt} sizes="(max-width: 768px) 100vw, 40vw" />
              </ImageBlob>
              <div className="relative col-span-5 aspect-[4/3] overflow-hidden rounded-3xl bg-ocean-100 sm:col-span-2 sm:aspect-auto sm:h-full">
                <Media image={visit.images.side.src} alt={visit.images.side.alt} sizes="(max-width: 768px) 100vw, 25vw" />
              </div>
              <div className="relative col-span-5 aspect-[4/3] overflow-hidden rounded-3xl bg-ocean-100 sm:col-span-2 sm:h-full">
                <Media image={visit.images.detail.src} alt={visit.images.detail.alt} sizes="(max-width: 768px) 100vw, 25vw" />
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section id="partners" aria-labelledby="partners-title" className="scroll-mt-24 py-16 md:py-20">
        <Container>
          <h2 id="partners-title" className="text-center font-heading text-sm font-semibold uppercase tracking-[0.18em] text-ocean-700">
            Partners
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-center text-sm text-neutral-700">
            Logos and names are placeholders.
          </p>
          <ul className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
            {partners.map((partner) => (
              <li key={partner.id}>
                <PartnerLogo partner={partner} />
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section id="social" className="scroll-mt-24 border-t border-neutral-100 py-16 md:py-24">
        <Container>
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeader eyebrow="Instagram" title={social.title} lede={social.lede} />
            <a
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-semibold text-ocean-700 underline-offset-4 hover:underline"
            >
              {social.handle}
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </div>
          <div className="mt-8">
            <Carousel label="Films from the OKEAM station">
              {reels.map((reel) => (
                <VideoCard key={reel.id} reel={reel} />
              ))}
            </Carousel>
          </div>
        </Container>
      </section>
    </>
  );
}

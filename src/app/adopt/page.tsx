import type { Metadata } from "next";
import { Button } from "@/components/Button";
import { Container } from "@/components/Container";
import { FaqItem } from "@/components/FaqItem";
import { FeatureCard } from "@/components/FeatureCard";
import { ImageBlob } from "@/components/ImageBlob";
import { Media } from "@/components/PlaceholderImage";
import { PackageCard } from "@/components/PackageCard";
import { PatientCard } from "@/components/PatientCard";
import { SectionHeader } from "@/components/SectionHeader";
import { StepCard } from "@/components/StepCard";
import { faq } from "@/content/faq";
import { adoptionPackages, friendsPackage } from "@/content/packages";
import { adoptablePatients } from "@/content/patients";
import { adoptionSteps } from "@/content/steps";
import { checkoutHref } from "@/lib/checkout";

export const metadata: Metadata = {
  title: "Adopt a turtle",
  description:
    "Adopt a sea turtle in rehabilitation on Madeira, give an adoption as a gift, or become a Friend of OKEAM.",
};

const reasons = [
  {
    icon: "turtle" as const,
    title: "Rescue, treatment and release",
    text: "Your gift pays for the path from the first phone call to the day they swim off.",
  },
  {
    icon: "path" as const,
    title: "Follow the journey",
    text: "We share simple updates while your turtle is in care. No noise, just how they are doing.",
  },
  {
    icon: "heart" as const,
    title: "Support a registered NGO",
    text: "OKEAM is a registered non-profit. Your donation may be tax-deductible, depending on where you live.",
  },
];

export default function AdoptPage() {
  return (
    <>
      <section className="py-14 md:py-20">
        <Container className="grid items-center gap-12 md:grid-cols-2">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-ocean-700">Adopt a turtle</p>
            <h1 className="mt-3 font-heading text-4xl font-medium leading-[1.1] tracking-tight text-ink sm:text-5xl">
              Help a sea turtle find its way home.
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-neutral-700 md:text-lg">
              Choose a patient and follow their recovery. Adoptions fund food, medicine, and the daily work of the station.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button href="#turtles">Choose a turtle</Button>
              <Button href="#gift" variant="secondary">
                Give as a gift
              </Button>
            </div>
          </div>
          <ImageBlob>
            <Media
              image={{ scene: "release", seed: 2 }}
              alt="Placeholder photo of a sea turtle on its way back to the water"
            />
          </ImageBlob>
        </Container>
      </section>

      <section className="pb-16 md:pb-24" aria-labelledby="why-adopt">
        <Container>
          <SectionHeader
            id="why-adopt"
            title="Your adoption keeps rehabilitation going"
            lede="A single gift covers real days of care: clean water, food, and the people beside the tank."
          />
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {reasons.map((reason) => (
              <FeatureCard key={reason.title} icon={reason.icon} title={reason.title} text={reason.text} />
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-ocean-50 py-16 md:py-24" aria-labelledby="how-it-works">
        <Container>
          <SectionHeader id="how-it-works" eyebrow="How it works" title="Three simple steps" />
          <ol className="mt-10 grid gap-5 md:grid-cols-3">
            {adoptionSteps.map((step, index) => (
              <li key={step.title}>
                <StepCard step={step} index={index} variant="numbered" />
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <section id="packages" className="scroll-mt-24 py-16 md:py-24">
        <Container>
          <SectionHeader
            eyebrow="Packages"
            title="Choose your adoption"
            lede="Both are one-time gifts. Friends of OKEAM, further down, is the monthly alternative."
            align="center"
          />
          <div className="mx-auto mt-10 grid max-w-4xl items-stretch gap-6 md:grid-cols-2">
            {adoptionPackages.map((pack) => (
              <PackageCard key={pack.id} pack={pack} />
            ))}
          </div>
        </Container>
      </section>

      <section id="turtles" className="scroll-mt-24 bg-neutral-50 py-16 md:py-24">
        <Container>
          <SectionHeader
            eyebrow="Patients"
            title="Choose your turtle"
            lede="These turtles are open for adoption. Every name and photo is a placeholder."
          />
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {adoptablePatients.map((patient) => (
              <PatientCard key={patient.id} patient={patient} action="adopt" />
            ))}
          </div>
        </Container>
      </section>

      <section id="gift" className="scroll-mt-24 py-16 md:py-24">
        <Container>
          <div className="grid items-center gap-8 overflow-hidden rounded-[2rem] bg-sand md:grid-cols-2">
            <div className="p-6 md:p-10">
              <ImageBlob>
                <Media image={{ scene: "care", seed: 5 }} alt="Placeholder photo of a turtle being cared for" />
              </ImageBlob>
            </div>
            <div className="px-6 pb-10 md:py-12 md:pr-12">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-ocean-700">A gift</p>
              <h2 className="mt-3 font-heading text-3xl font-medium tracking-tight text-ink md:text-4xl">
                Perfect as a Christmas gift
              </h2>
              <p className="mt-4 text-base leading-relaxed text-neutral-700">
                Give an adoption in someone else’s name. We will prepare a certificate they can keep. Gift checkout is a placeholder for now.
              </p>
              <Button href={checkoutHref({ packageId: "adopt", intent: "gift" })} className="mt-6">
                Give an adoption
              </Button>
            </div>
          </div>
        </Container>
      </section>

      <section className="pb-16 md:pb-8" aria-labelledby="friends-title">
        <Container>
          <div className="flex flex-col items-start justify-between gap-6 rounded-3xl border border-ocean-200 bg-ocean-50 p-7 md:flex-row md:items-center md:p-10">
            <div className="max-w-xl">
              <h2 id="friends-title" className="font-heading text-2xl font-medium tracking-tight text-ink md:text-3xl">
                Prefer to help every patient? Become a Friend of OKEAM
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-neutral-700 md:text-base">
                From €1 a month, shared across every turtle in care — not just one. {friendsPackage.description}
              </p>
            </div>
            <Button href={checkoutHref({ packageId: "friends", intent: "friend" })} variant="dark" className="shrink-0">
              Give monthly
            </Button>
          </div>
        </Container>
      </section>

      <section id="faq" className="scroll-mt-24 py-16 md:py-24">
        <Container>
          <div className="mx-auto max-w-3xl">
          <SectionHeader eyebrow="Questions" title="Good to know" align="center" />
          <div className="mt-8 border-t border-neutral-200">
            {faq.map((entry) => (
              <FaqItem key={entry.id} question={entry.question} answer={entry.answer} />
            ))}
          </div>
          </div>
        </Container>
      </section>

      <section className="bg-ocean-50 py-16 md:py-24">
        <Container className="text-center">
          <h2 className="font-heading text-3xl font-medium tracking-tight text-ink md:text-4xl">Ready to help a turtle home?</h2>
          <p className="mx-auto mt-4 max-w-xl text-neutral-700">Choose a patient, or support every turtle in care.</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Button href="#turtles">Choose a turtle</Button>
            <Button href={checkoutHref({ packageId: "friends", intent: "friend" })} variant="secondary">
              Become a friend
            </Button>
          </div>
        </Container>
      </section>
    </>
  );
}

import type { Metadata } from "next";
import { Container } from "@/components/Container";
import { PatientDirectory } from "@/components/PatientDirectory";
import { TrackingMap } from "@/components/TrackingMap";
import { directoryIntro } from "@/content/directory";
import { trackingIntro } from "@/content/tracking";

export const metadata: Metadata = {
  title: "Patients",
  description: directoryIntro.lede,
};

export default function PatientsPage() {
  return (
    <>
      <section className="py-14 md:py-20">
        <Container>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-ocean-700">{directoryIntro.eyebrow}</p>
          <h1 className="mt-3 max-w-3xl font-heading text-4xl font-medium leading-[1.1] tracking-tight text-ink sm:text-5xl">
            {directoryIntro.title}
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-neutral-700 md:text-lg">{directoryIntro.lede}</p>
          <div className="mt-8">
            <PatientDirectory />
          </div>
        </Container>
      </section>
      <section className="bg-ocean-50 py-16 md:py-24" aria-labelledby="tracking-title">
        <Container>
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-ocean-700">{trackingIntro.eyebrow}</p>
              <h2 id="tracking-title" className="mt-3 font-heading text-3xl font-medium tracking-tight text-ink md:text-4xl">
                {trackingIntro.title}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-neutral-700 md:text-lg">{trackingIntro.lede}</p>
            </div>
            <p className="shrink-0 rounded-full bg-white px-3 py-1 text-xs font-semibold text-ocean-800">{trackingIntro.exampleLabel}</p>
          </div>
          <div className="mt-8">
            <TrackingMap />
          </div>
          <p className="mt-6 max-w-3xl text-sm leading-relaxed text-neutral-700">{trackingIntro.note}</p>
        </Container>
      </section>
    </>
  );
}

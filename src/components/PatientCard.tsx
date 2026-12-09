import { Button } from "@/components/Button";
import { Media } from "@/components/PlaceholderImage";
import { StatusBadge } from "@/components/StatusBadge";
import type { Patient } from "@/content/types";
import { checkoutHref } from "@/lib/checkout";

export function PatientCard({
  patient,
  action = "link",
}: {
  patient: Patient;
  action?: "link" | "adopt";
}) {
  return (
    <article className="flex h-full flex-col overflow-hidden rounded-3xl border border-neutral-200 bg-white">
      <div className="relative aspect-[4/3] bg-ocean-100">
        <Media image={patient.image} alt={patient.imageAlt} className="absolute inset-0" />
        <div className="absolute left-3 top-3">
          <StatusBadge status={patient.status} />
        </div>
      </div>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-heading text-xl font-medium text-ink">{patient.name}</h3>
        <p className="mt-1 text-sm font-medium text-ocean-700">{patient.species}</p>
        <p className="mt-3 flex-1 text-sm leading-relaxed text-neutral-700">{patient.summary}</p>
        {action === "adopt" && patient.available ? (
          <Button
            href={checkoutHref({ packageId: "adopt", patientId: patient.id, intent: "adopt" })}
            className="mt-5 w-full"
            ariaLabel={`Adopt ${patient.name}`}
          >
            Adopt
          </Button>
        ) : (
          <p className="mt-5 text-sm text-neutral-500">
            {patient.status === "in-care" ? "In rehabilitation" : "No longer at the station"}
          </p>
        )}
      </div>
    </article>
  );
}

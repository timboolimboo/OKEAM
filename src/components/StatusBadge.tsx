import type { PatientStatus } from "@/content/types";
import { cn } from "@/lib/cn";

const labels: Record<PatientStatus, string> = {
  "in-care": "In care",
  released: "Released",
  tracked: "Tracked",
};

const tones: Record<PatientStatus, string> = {
  "in-care": "bg-ocean-100 text-ocean-800",
  released: "bg-sand text-ink",
  tracked: "bg-ocean-800 text-white",
};

export function StatusBadge({ status }: { status: PatientStatus }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2.5 py-1 text-xs font-semibold tracking-wide",
        tones[status],
      )}
    >
      {labels[status]}
    </span>
  );
}

"use client";

import { useMemo, useState } from "react";
import { PatientCard } from "@/components/PatientCard";
import { directoryPatients, patientFilters, type PatientFilter } from "@/content/directory";
import { cn } from "@/lib/cn";

const headings: Record<PatientFilter, string> = {
  all: "All patients",
  "in-care": "Currently in care",
  released: "Released",
  tracked: "Tracked",
};

export function PatientDirectory() {
  const [filter, setFilter] = useState<PatientFilter>("in-care");
  const visible = useMemo(
    () => (filter === "all" ? directoryPatients : directoryPatients.filter((patient) => patient.status === filter)),
    [filter],
  );

  return (
    <div>
      <div role="group" aria-label="Filter patients" className="flex flex-wrap gap-2">
        {patientFilters.map((item) => {
          const selected = filter === item.id;
          return (
            <button
              key={item.id}
              type="button"
              aria-pressed={selected}
              onClick={() => setFilter(item.id)}
              className={cn(
                "rounded-full px-4 py-2 text-sm font-medium",
                selected ? "bg-ocean-800 text-white" : "bg-ocean-50 text-ocean-800 hover:bg-ocean-100",
              )}
            >
              {item.label}
            </button>
          );
        })}
      </div>
      <h2 className="mt-8 font-heading text-2xl font-medium text-ink">
        {headings[filter]} · {visible.length} {visible.length === 1 ? "patient" : "patients"}
      </h2>
      <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((patient) => (
          <PatientCard
            key={patient.id}
            patient={{ ...patient, showOnHome: false }}
            action={patient.available ? "adopt" : "link"}
          />
        ))}
      </div>
    </div>
  );
}

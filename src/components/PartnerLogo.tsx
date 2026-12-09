import type { Partner } from "@/content/types";

export function PartnerLogo({ partner }: { partner: Partner }) {
  return (
    <div className="flex h-16 items-center justify-center rounded-2xl border border-dashed border-neutral-200 bg-neutral-50 px-4 text-center">
      <p className="font-heading text-sm font-medium text-neutral-700">
        {partner.name}
        <span className="mt-0.5 block text-[10px] font-semibold uppercase tracking-[0.14em] text-neutral-500">
          Placeholder
        </span>
      </p>
    </div>
  );
}

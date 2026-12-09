import { Media } from "@/components/PlaceholderImage";
import type { TeamMember } from "@/content/types";

export function TeamCard({ member }: { member: TeamMember }) {
  return (
    <article className="rounded-3xl bg-ocean-50 px-6 py-8 text-center">
      <div className="mx-auto h-24 w-24 overflow-hidden rounded-full bg-ocean-200">
        <Media image={member.image} alt={member.imageAlt} showChip={false} />
      </div>
      <h3 className="mt-4 font-heading text-lg font-medium text-ink">{member.name}</h3>
      <p className="mt-1 text-sm text-neutral-700">{member.role}</p>
      <p className="mt-2 text-xs font-semibold uppercase tracking-[0.14em] text-ocean-700">Placeholder</p>
    </article>
  );
}

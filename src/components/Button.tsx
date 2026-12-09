import Link from "next/link";
import { cn } from "@/lib/cn";

type Variant = "primary" | "secondary" | "on-dark" | "dark";

const variants: Record<Variant, string> = {
  primary: "bg-brand text-white hover:bg-ocean-600",
  secondary: "border border-neutral-300 bg-white text-ink hover:border-ocean-400 hover:bg-ocean-50",
  "on-dark": "bg-white text-ocean-800 hover:bg-ocean-50",
  dark: "bg-ink text-white hover:bg-neutral-700",
};

const secondaryOnDark = "border border-white/75 bg-transparent text-white hover:bg-white/10";

type Common = {
  variant?: Variant;
  /** Outline treatment when a secondary button sits on the hero video or another dark surface. */
  surface?: "light" | "dark";
  className?: string;
  children: React.ReactNode;
  ariaLabel?: string;
};

type AsLink = Common & { href: string };
type AsButton = Common & {
  href?: undefined;
  type?: "button" | "submit";
  onClick?: () => void;
  disabled?: boolean;
  ariaExpanded?: boolean;
  ariaControls?: string;
  ariaPressed?: boolean;
};

const base =
  "inline-flex items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium transition-colors disabled:cursor-not-allowed disabled:opacity-40";

export function Button(props: AsLink | AsButton) {
  const variant = props.variant ?? "primary";
  const className = cn(
    base,
    variant === "secondary" && props.surface === "dark" ? secondaryOnDark : variants[variant],
    props.className,
  );

  if ("href" in props && typeof props.href === "string") {
    const external = props.href.startsWith("http");
    if (external) {
      return (
        <a href={props.href} className={className} aria-label={props.ariaLabel} target="_blank" rel="noopener noreferrer">
          {props.children}
        </a>
      );
    }
    return (
      <Link href={props.href} className={className} aria-label={props.ariaLabel}>
        {props.children}
      </Link>
    );
  }

  return (
    <button
      type={props.type ?? "button"}
      className={className}
      onClick={props.onClick}
      disabled={props.disabled}
      aria-label={props.ariaLabel}
      aria-expanded={props.ariaExpanded}
      aria-controls={props.ariaControls}
      aria-pressed={props.ariaPressed}
    >
      {props.children}
    </button>
  );
}

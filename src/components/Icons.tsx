import { cn } from "@/lib/cn";

type IconName =
  | "heart"
  | "wave"
  | "people"
  | "check"
  | "play"
  | "menu"
  | "close"
  | "arrow-left"
  | "arrow-right"
  | "gift"
  | "turtle"
  | "path";

const paths: Record<IconName, React.ReactNode> = {
  heart: (
    <path d="M12 19s-7-4.4-7-8.5A3.5 3.5 0 0 1 12 8a3.5 3.5 0 0 1 7 2.5C19 14.6 12 19 12 19Z" />
  ),
  wave: <path d="M3 15c2 0 2-2 4-2s2 2 4 2 2-2 4-2 2 2 4 2M3 10c2 0 2-2 4-2s2 2 4 2 2-2 4-2 2 2 4 2" />,
  people: (
    <>
      <circle cx="9" cy="9" r="2.2" />
      <circle cx="16" cy="10" r="1.8" />
      <path d="M4.8 18.5c.6-2.4 2.4-3.7 4.2-3.7s3.6 1.3 4.2 3.7M13 14.8c1.3-.5 2.6-.4 3.6.6 1 .9 1.5 2 1.7 3.1" />
    </>
  ),
  check: <path d="M5 12.5 9.2 17 19 7" />,
  play: <path d="M9 7.5v9l8-4.5-8-4.5Z" fill="currentColor" stroke="none" />,
  menu: <path d="M4 7h16M4 12h16M4 17h16" />,
  close: <path d="M6 6l12 12M18 6 6 18" />,
  "arrow-left": <path d="M15 5 8 12l7 7" />,
  "arrow-right": <path d="M9 5l7 7-7 7" />,
  gift: (
    <>
      <rect x="4" y="11" width="16" height="8" rx="1.5" />
      <path d="M4 11h16M12 11v8M12 11c-2 0-3.5-2.2-2.2-3.6S12 8.2 12 11Zm0 0c2 0 3.5-2.2 2.2-3.6S12 8.2 12 11Z" />
    </>
  ),
  turtle: (
    <>
      <ellipse cx="14" cy="13.5" rx="6.2" ry="4.2" />
      <circle cx="6.6" cy="13.6" r="2.1" />
      <path d="M10 9.2 7.6 6.6M17.4 9 20 6.8M10.2 17.6 7.8 20M17.2 17.8 19.6 20.2" />
    </>
  ),
  path: (
    <>
      <circle cx="6" cy="7" r="1.7" fill="currentColor" stroke="none" />
      <circle cx="12" cy="12" r="1.7" fill="currentColor" stroke="none" />
      <circle cx="18" cy="17" r="1.7" fill="currentColor" stroke="none" />
      <path d="M7.4 8.2 10.4 10.6M13.5 13.2 16.5 15.6" />
    </>
  ),
};

export function Icon({ name, className }: { name: IconName; className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={cn("h-5 w-5", className)}
    >
      {paths[name]}
    </svg>
  );
}

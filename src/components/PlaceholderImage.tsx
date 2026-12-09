import Image from "next/image";
import { useId } from "react";
import type { MediaRef, Scene } from "@/content/types";
import { cn } from "@/lib/cn";

const palettes: Array<[string, string, string]> = [
  ["#1d4354", "#2a5a6d", "#59a9c4"],
  ["#16303b", "#3a7489", "#7ebcd1"],
  ["#2a5a6d", "#488da5", "#c3e0ea"],
  ["#1d4354", "#3a7489", "#a2cfde"],
  ["#16303b", "#2a5a6d", "#59a9c4"],
  ["#2a5a6d", "#59a9c4", "#e1f0f4"],
  ["#1d4354", "#488da5", "#dfe6e9"],
  ["#3a7489", "#7ebcd1", "#f2f8fa"],
];

function Turtle({ shade }: { shade: string }) {
  return (
    <g>
      <ellipse cx="250" cy="470" rx="78" ry="28" transform="rotate(-28 250 470)" fill={shade} opacity="0.55" />
      <ellipse cx="560" cy="490" rx="86" ry="26" transform="rotate(24 560 490)" fill={shade} opacity="0.55" />
      <ellipse cx="270" cy="330" rx="64" ry="22" transform="rotate(-18 270 330)" fill={shade} opacity="0.45" />
      <ellipse cx="540" cy="318" rx="70" ry="20" transform="rotate(16 540 318)" fill={shade} opacity="0.45" />
      <ellipse cx="420" cy="410" rx="168" ry="118" fill="#f7f9fa" />
      <ellipse cx="248" cy="430" rx="58" ry="40" fill="#f7f9fa" />
      <circle cx="214" cy="422" r="5" fill={shade} />
      <ellipse cx="600" cy="448" rx="28" ry="16" fill="#f7f9fa" />
      <ellipse cx="390" cy="390" rx="28" ry="22" fill={shade} opacity="0.18" />
      <ellipse cx="450" cy="400" rx="26" ry="20" fill={shade} opacity="0.18" />
      <ellipse cx="400" cy="450" rx="24" ry="18" fill={shade} opacity="0.16" />
      <ellipse cx="460" cy="455" rx="22" ry="16" fill={shade} opacity="0.16" />
    </g>
  );
}

function Portrait({ shade }: { shade: string }) {
  return (
    <g fill="#f7f9fa">
      <circle cx="400" cy="300" r="92" />
      <path d="M210 690c30-150 90-210 190-210s160 60 190 210v120H210Z" />
      <circle cx="368" cy="292" r="6" fill={shade} opacity="0.35" />
      <circle cx="432" cy="292" r="6" fill={shade} opacity="0.35" />
    </g>
  );
}

export function PlaceholderImage({
  scene = "turtle",
  seed = 0,
  label,
  className,
  showChip = true,
}: {
  scene?: Scene;
  seed?: number;
  label: string;
  className?: string;
  showChip?: boolean;
}) {
  const rawId = useId().replace(/:/g, "");
  const [deep, mid, light] = palettes[Math.abs(seed) % palettes.length];
  const gradientId = `ph-${rawId}`;
  const decorative = label.trim().length === 0;

  return (
    <svg
      viewBox="0 0 800 800"
      role={decorative ? undefined : "img"}
      aria-label={decorative ? undefined : label}
      aria-hidden={decorative ? true : undefined}
      preserveAspectRatio="xMidYMid slice"
      className={cn("h-full w-full", className)}
    >
      {decorative ? null : <title>{label}</title>}
      <defs>
        <linearGradient id={gradientId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={deep} />
          <stop offset="55%" stopColor={mid} />
          <stop offset="100%" stopColor={light} />
        </linearGradient>
      </defs>
      <rect width="800" height="800" fill={`url(#${gradientId})`} />
      <path d="M0 620c80-40 120-40 200 0s140 40 220 0 140-40 220 0 80 30 160 0v180H0Z" fill="#ffffff" opacity="0.16" />
      <path d="M0 680c90-30 140-20 220 10s150 20 230-10 140-30 210 0 70 20 140 0v120H0Z" fill="#ffffff" opacity="0.12" />
      {scene === "portrait" ? <Portrait shade={deep} /> : null}
      {scene === "station" ? (
        <g>
          <rect x="160" y="250" width="220" height="280" rx="28" fill="#f7f9fa" opacity="0.9" />
          <rect x="420" y="310" width="220" height="220" rx="28" fill="#f7f9fa" opacity="0.75" />
          <path d="M190 470h160M450 470h160" stroke={deep} strokeWidth="8" opacity="0.25" />
        </g>
      ) : null}
      {scene === "release" ? (
        <g>
          <circle cx="620" cy="180" r="48" fill="#f7f3ec" opacity="0.9" />
          <Turtle shade={deep} />
        </g>
      ) : null}
      {scene !== "portrait" && scene !== "station" && scene !== "release" ? <Turtle shade={deep} /> : null}
      {showChip ? (
        <g>
          <rect x="300" y="520" width="200" height="40" rx="20" fill="#ffffff" opacity="0.94" />
          <text
            x="400"
            y="546"
            textAnchor="middle"
            fontFamily="DM Sans, sans-serif"
            fontSize="18"
            fontWeight="600"
            fill="#16303b"
          >
            Placeholder
          </text>
        </g>
      ) : null}
    </svg>
  );
}

export function Media({
  image,
  alt,
  className,
  showChip = true,
  sizes = "(max-width: 768px) 100vw, 40vw",
  fit = "cover",
}: {
  image: MediaRef;
  alt: string;
  className?: string;
  showChip?: boolean;
  sizes?: string;
  fit?: "cover" | "contain";
}) {
  if (typeof image === "string") {
    return (
      <div className={cn("relative h-full w-full", className)}>
        <Image
          src={image}
          alt={alt}
          fill
          sizes={sizes}
          className={fit === "contain" ? "object-contain" : "object-cover"}
        />
      </div>
    );
  }
  return (
    <PlaceholderImage
      scene={image.scene}
      seed={image.seed ?? 0}
      label={alt}
      className={className}
      showChip={showChip}
    />
  );
}

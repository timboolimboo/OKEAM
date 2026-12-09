import Image from "next/image";
import { cn } from "@/lib/cn";

export function Logo({
  variant = "color",
  className,
}: {
  variant?: "color" | "white";
  className?: string;
}) {
  const src = variant === "white" ? "/logo-white.svg" : "/logo.svg";
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <Image
        src={src}
        alt=""
        width={52}
        height={44}
        unoptimized
        loading="eager"
        className={cn("w-auto", variant === "white" ? "h-14" : "h-11")}
      />
      <span
        className={cn(
          "font-heading text-xl font-semibold tracking-tight",
          variant === "white" ? "text-white" : "text-ink",
        )}
      >
        OKEAM
      </span>
    </span>
  );
}

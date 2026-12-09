import { cn } from "@/lib/cn";

export function ImageBlob({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("image-blob relative aspect-square w-full", className)}>
      <div className="absolute inset-0">{children}</div>
    </div>
  );
}

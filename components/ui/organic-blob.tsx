import { cn } from "@/lib/utils";

interface OrganicBlobProps {
  className?: string;
  color?: string;
  floatClass?: string;
}

export function OrganicBlob({
  className,
  color = "#3A6EA5",
  floatClass = "animate-float",
}: OrganicBlobProps) {
  return (
    <div
      aria-hidden
      className={cn(
        "pointer-events-none absolute rounded-full blur-3xl opacity-30",
        floatClass,
        className
      )}
      style={{ background: color }}
    />
  );
}

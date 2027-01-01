import { cn } from "@/lib/utils";

/** Small rising arrow with the square head and curved tail of the logo. */
export function Arrow({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 16 16"
      aria-hidden="true"
      className={cn("size-4 shrink-0 fill-none stroke-current", className)}
      strokeWidth="1.75"
    >
      <path d="M5 2.5h8.5V11M13 3C10.5 8.5 4 6.5 2.5 14" />
    </svg>
  );
}

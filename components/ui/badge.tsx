import type { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

export function Badge({ className, ...props }: HTMLAttributes<HTMLSpanElement>) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border bg-white/[0.04] px-3 py-1 text-xs font-medium text-muted transition-colors duration-300 hover:border-accent/40 hover:text-white",
        className
      )}
      {...props}
    />
  );
}

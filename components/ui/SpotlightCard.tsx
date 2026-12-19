"use client";

import { useRef, type ReactNode, type MouseEvent } from "react";
import { useIsFinePointer, usePrefersReducedMotion } from "@/hooks/useMediaQuery";
import { cn } from "@/lib/utils";

interface SpotlightCardProps {
  children: ReactNode;
  className?: string;
  spotlightColor?: string;
}

/**
 * Wraps content with a radial spotlight that tracks the cursor, adding
 * cursor-reactive depth. The glare is driven by CSS custom properties so it
 * stays on the compositor thread and never triggers layout.
 */
export function SpotlightCard({
  children,
  className,
  spotlightColor = "rgba(110, 231, 255, 0.14)",
}: SpotlightCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const finePointer = useIsFinePointer();
  const reducedMotion = usePrefersReducedMotion();
  const enabled = finePointer && !reducedMotion;

  const onMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    if (!enabled || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    ref.current.style.setProperty("--spot-x", `${event.clientX - rect.left}px`);
    ref.current.style.setProperty("--spot-y", `${event.clientY - rect.top}px`);
    ref.current.style.setProperty("--spot-opacity", "1");
  };

  const onMouseLeave = () => {
    ref.current?.style.setProperty("--spot-opacity", "0");
  };

  return (
    <div
      ref={ref}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      className={cn("group/spot relative overflow-hidden", className)}
      style={
        {
          "--spot-color": spotlightColor,
          "--spot-opacity": "0",
        } as React.CSSProperties
      }
    >
      {enabled && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10 transition-opacity duration-300"
          style={{
            opacity: "var(--spot-opacity)",
            background:
              "radial-gradient(320px circle at var(--spot-x, 50%) var(--spot-y, 50%), var(--spot-color), transparent 65%)",
          }}
        />
      )}
      {children}
    </div>
  );
}

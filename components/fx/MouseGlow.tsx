"use client";

import { useEffect, useRef } from "react";
import { gsap } from "@/animations/gsap";
import { useIsFinePointer, usePrefersReducedMotion } from "@/hooks/useMediaQuery";

export function MouseGlow() {
  const glowRef = useRef<HTMLDivElement>(null);
  const finePointer = useIsFinePointer();
  const reducedMotion = usePrefersReducedMotion();
  const enabled = finePointer && !reducedMotion;

  useEffect(() => {
    if (!enabled || !glowRef.current) return;

    const moveX = gsap.quickTo(glowRef.current, "x", { duration: 0.8, ease: "power3.out" });
    const moveY = gsap.quickTo(glowRef.current, "y", { duration: 0.8, ease: "power3.out" });

    const onMove = (event: MouseEvent) => {
      moveX(event.clientX);
      moveY(event.clientY);
    };

    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[1] overflow-hidden">
      <div
        ref={glowRef}
        className="absolute -left-[300px] -top-[300px] h-[600px] w-[600px] rounded-full opacity-[0.07]"
        style={{
          background:
            "radial-gradient(circle, #6EE7FF 0%, #A855F7 35%, transparent 70%)",
        }}
      />
    </div>
  );
}

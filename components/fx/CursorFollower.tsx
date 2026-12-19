"use client";

import { useEffect, useRef } from "react";
import { gsap } from "@/animations/gsap";
import { useIsFinePointer, usePrefersReducedMotion } from "@/hooks/useMediaQuery";

const INTERACTIVE_SELECTOR = "a, button, [role='button'], input, textarea, select";

export function CursorFollower() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const finePointer = useIsFinePointer();
  const reducedMotion = usePrefersReducedMotion();
  const enabled = finePointer && !reducedMotion;

  useEffect(() => {
    if (!enabled || !dotRef.current || !ringRef.current) return;

    document.body.classList.add("custom-cursor");

    const dotX = gsap.quickTo(dotRef.current, "x", { duration: 0.12, ease: "power2.out" });
    const dotY = gsap.quickTo(dotRef.current, "y", { duration: 0.12, ease: "power2.out" });
    const ringX = gsap.quickTo(ringRef.current, "x", { duration: 0.45, ease: "power3.out" });
    const ringY = gsap.quickTo(ringRef.current, "y", { duration: 0.45, ease: "power3.out" });

    const onMove = (event: MouseEvent) => {
      dotX(event.clientX);
      dotY(event.clientY);
      ringX(event.clientX);
      ringY(event.clientY);
    };

    const onOver = (event: MouseEvent) => {
      const target = event.target as HTMLElement;
      const interactive = target.closest(INTERACTIVE_SELECTOR);
      gsap.to(ringRef.current, {
        scale: interactive ? 2.2 : 1,
        opacity: interactive ? 0.6 : 1,
        duration: 0.3,
      });
      gsap.to(dotRef.current, { scale: interactive ? 0.5 : 1, duration: 0.3 });
    };

    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseover", onOver);

    return () => {
      document.body.classList.remove("custom-cursor");
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseover", onOver);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[90]">
      <div
        ref={dotRef}
        className="absolute -left-1 -top-1 h-2 w-2 rounded-full bg-accent"
      />
      <div
        ref={ringRef}
        className="absolute -left-4 -top-4 h-8 w-8 rounded-full border border-accent/50"
      />
    </div>
  );
}

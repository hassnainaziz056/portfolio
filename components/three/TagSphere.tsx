"use client";

import { useEffect, useMemo, useRef } from "react";
import { useIsFinePointer, usePrefersReducedMotion } from "@/hooks/useMediaQuery";
import { cn } from "@/lib/utils";

interface TagSphereProps {
  tags: string[];
  className?: string;
  radius?: number;
}

interface Vec3 {
  x: number;
  y: number;
  z: number;
}

/**
 * Interactive 3D tag cloud. Points are distributed on a sphere with the
 * Fibonacci lattice, rotated every frame, and steered by the pointer. Pure CSS
 * 3D transforms — no WebGL — so it stays cheap and degrades to a static grid
 * when reduced-motion is requested.
 */
export function TagSphere({ tags, className, radius = 150 }: TagSphereProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const reducedMotion = usePrefersReducedMotion();
  const finePointer = useIsFinePointer();

  const basePositions = useMemo<Vec3[]>(() => {
    const count = tags.length;
    const points: Vec3[] = [];
    const offset = 2 / count;
    const increment = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < count; i++) {
      const y = i * offset - 1 + offset / 2;
      const r = Math.sqrt(1 - y * y);
      const phi = i * increment;
      points.push({ x: Math.cos(phi) * r, y, z: Math.sin(phi) * r });
    }
    return points;
  }, [tags.length]);

  useEffect(() => {
    if (reducedMotion) return;
    const container = containerRef.current;
    if (!container) return;

    let frame = 0;
    let angleX = -0.2;
    let angleY = 0;
    // Target rotation speed, nudged by the pointer.
    let speedX = 0.0016;
    let speedY = 0.003;

    const onPointerMove = (event: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      speedY = ((event.clientX - cx) / rect.width) * 0.012;
      speedX = -((event.clientY - cy) / rect.height) * 0.012;
    };

    const render = () => {
      angleX += speedX;
      angleY += speedY;
      const sinX = Math.sin(angleX);
      const cosX = Math.cos(angleX);
      const sinY = Math.sin(angleY);
      const cosY = Math.cos(angleY);

      for (let i = 0; i < basePositions.length; i++) {
        const el = itemRefs.current[i];
        if (!el) continue;
        const p = basePositions[i];
        // Rotate around Y then X.
        const x1 = p.x * cosY - p.z * sinY;
        const z1 = p.x * sinY + p.z * cosY;
        const y2 = p.y * cosX - z1 * sinX;
        const z2 = p.y * sinX + z1 * cosX;

        const scale = (z2 + 2) / 3;
        el.style.transform = `translate3d(${x1 * radius}px, ${y2 * radius}px, 0) scale(${scale})`;
        el.style.opacity = `${0.35 + ((z2 + 1) / 2) * 0.65}`;
        el.style.zIndex = `${Math.round((z2 + 1) * 100)}`;
      }
      frame = requestAnimationFrame(render);
    };

    render();
    if (finePointer) {
      window.addEventListener("pointermove", onPointerMove, { passive: true });
    }

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", onPointerMove);
    };
  }, [basePositions, radius, reducedMotion, finePointer]);

  if (reducedMotion) {
    return (
      <div className={cn("flex flex-wrap items-center justify-center gap-2.5", className)}>
        {tags.map((tag) => (
          <span
            key={tag}
            className="rounded-full border bg-white/[0.04] px-3.5 py-1.5 text-sm text-muted"
          >
            {tag}
          </span>
        ))}
      </div>
    );
  }

  return (
    <div
      className={cn("relative flex items-center justify-center [perspective:900px]", className)}
      aria-hidden="true"
    >
      <div
        ref={containerRef}
        className="relative h-0 w-0 [transform-style:preserve-3d]"
      >
        {tags.map((tag, index) => (
          <span
            key={tag}
            ref={(node) => {
              itemRefs.current[index] = node;
            }}
            className="absolute left-0 top-0 -translate-x-1/2 -translate-y-1/2 whitespace-nowrap rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-sm font-medium text-white backdrop-blur-sm [will-change:transform,opacity]"
          >
            {tag}
          </span>
        ))}
      </div>
    </div>
  );
}

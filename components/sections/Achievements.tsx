"use client";

import { useEffect, useRef, useState } from "react";
import { animate, motion, useInView, useReducedMotion } from "framer-motion";
import { STATS } from "@/constants/data";
import { fadeUp } from "@/animations/variants";

function CountUp({ value, suffix }: { value: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const reducedMotion = useReducedMotion();
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, value, {
      duration: reducedMotion ? 0 : 2,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (latest) => setDisplay(Math.round(latest)),
    });
    return () => controls.stop();
  }, [inView, value, reducedMotion]);

  return (
    <span ref={ref} className="tabular-nums">
      {display.toLocaleString()}
      {suffix}
    </span>
  );
}

export function Achievements() {
  return (
    <section className="chapter-section" aria-label="Achievements">
      <div className="section-shell relative">
        <p className="section-topline index-label">
          06 / IN NUMBERS — SAMPLE METRICS
        </p>
        <div className="grid grid-cols-2 overflow-hidden rounded-lg border lg:grid-cols-4">
          {STATS.map((stat, index) => (
            <motion.div
              key={stat.label}
              variants={fadeUp(index * 0.1)}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-60px" }}
              className="flex flex-col items-center gap-2 border-r border-t bg-card/60 px-6 py-10 first:border-t-0 md:py-14 [&:nth-child(2)]:border-t-0 lg:border-t-0 last:border-r-0"
            >
              <span className="font-display text-4xl font-normal tracking-tight text-accent md:text-6xl">
                <CountUp value={stat.value} suffix={stat.suffix} />
              </span>
              <span className="text-xs uppercase tracking-[0.1em] text-muted">
                {stat.label}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

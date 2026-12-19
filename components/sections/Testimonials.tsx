"use client";

import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { TESTIMONIALS } from "@/constants/data";
import { SectionHeading } from "@/components/ui/SectionHeading";

const AUTO_ADVANCE_MS = 5500;

export function Testimonials() {
  const [[index, direction], setState] = useState<[number, number]>([0, 1]);
  const [paused, setPaused] = useState(true);

  const paginate = useCallback((dir: number) => {
    setState(([current]) => [
      (current + dir + TESTIMONIALS.length) % TESTIMONIALS.length,
      dir,
    ]);
  }, []);

  useEffect(() => {
    if (paused) return;
    const interval = setInterval(() => paginate(1), AUTO_ADVANCE_MS);
    return () => clearInterval(interval);
  }, [paused, paginate]);

  const testimonial = TESTIMONIALS[index];

  return (
    <section className="chapter-section" aria-label="Testimonials">
      <div className="section-shell">
        <SectionHeading
          eyebrow="07 / KIND WORDS"
          title="Kind words from"
          highlight="great people"
          description="Sample testimonials for layout demonstration — not real endorsements."
        />

        <div
          className="relative max-w-4xl"
          onMouseEnter={() => setPaused(true)}
          onFocusCapture={() => setPaused(true)}
        >
          <Quote
            size={44}
            className="absolute -top-6 left-2 z-10 rotate-180 text-accent/30"
            aria-hidden="true"
          />

          <div className="relative min-h-[300px] overflow-hidden md:min-h-[260px]">
            <AnimatePresence mode="wait" custom={direction}>
              <motion.figure
                key={testimonial.name}
                custom={direction}
                initial={{ opacity: 0, x: direction > 0 ? 80 : -80 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: direction > 0 ? -80 : 80 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="glass flex h-full flex-col justify-between gap-8 rounded-lg p-8 md:p-10"
              >
                <blockquote className="font-serif text-2xl leading-relaxed md:text-3xl text-foreground/90">
                  &ldquo;{testimonial.quote}&rdquo;
                </blockquote>
                <figcaption className="flex items-center gap-4">
                  <span
                    className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full font-display text-sm font-bold text-background"
                    style={{ background: "var(--accent)" }}
                    aria-hidden="true"
                  >
                    {testimonial.initials}
                  </span>
                  <span className="flex flex-col">
                    <span className="font-medium text-foreground">
                      {testimonial.name}
                    </span>
                    <span className="text-sm text-muted">
                      {testimonial.role}
                    </span>
                  </span>
                </figcaption>
              </motion.figure>
            </AnimatePresence>
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-start gap-1 sm:gap-4">
            <button
              type="button"
              onClick={() => setPaused(!paused)}
              className="min-h-11 w-full px-3 text-left text-xs text-muted sm:w-auto"
              aria-pressed={!paused}
            >
              {paused ? "Play carousel" : "Pause carousel"}
            </button>
            <button
              type="button"
              onClick={() => paginate(-1)}
              aria-label="Previous testimonial"
              className="flex h-11 w-11 items-center justify-center rounded-full border bg-white/[0.03] text-foreground transition-colors duration-300 hover:border-accent/40 hover:text-accent"
            >
              <ChevronLeft size={18} />
            </button>
            <div className="flex items-center gap-2">
              {TESTIMONIALS.map((item, dotIndex) => (
                <button
                  key={item.name}
                  type="button"
                  aria-label={`Go to testimonial ${dotIndex + 1}`}
                  aria-current={dotIndex === index}
                  onClick={() =>
                    setState([dotIndex, dotIndex > index ? 1 : -1])
                  }
                  className="testimonial-dot"
                />
              ))}
            </div>
            <button
              type="button"
              onClick={() => paginate(1)}
              aria-label="Next testimonial"
              className="flex h-11 w-11 items-center justify-center rounded-full border bg-white/[0.03] text-foreground transition-colors duration-300 hover:border-accent/40 hover:text-accent"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

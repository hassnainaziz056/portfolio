"use client";

import { motion } from "framer-motion";
import { GraduationCap, Sparkles } from "lucide-react";
import { EDUCATION } from "@/constants/data";
import { fadeUp, scaleIn, staggerContainer } from "@/animations/variants";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Education() {
  return (
    <section id="education" className="chapter-section">
      <div className="section-shell">
        <SectionHeading
          eyebrow="05 / EDUCATION"
          title="Academic"
          highlight="journey"
        />

        <motion.div
          variants={scaleIn()}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="relative rounded-lg border"
        >
          <div className="rounded-lg bg-card p-8 md:p-10">
            <div className="flex flex-col gap-6 md:flex-row md:items-start md:gap-8">
              <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-md border bg-background text-accent">
                <GraduationCap size={28} />
              </span>
              <div className="flex-1">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <h3 className="font-display text-2xl font-normal">
                    {EDUCATION.institution}
                  </h3>
                  <span className="rounded-full border bg-white/[0.04] px-3.5 py-1 font-mono text-xs text-accent">
                    {EDUCATION.period}
                  </span>
                </div>
                <p className="mt-2 text-base font-medium text-accent">
                  {EDUCATION.degree}
                </p>

                <motion.ul
                  variants={staggerContainer(0.1, 0.2)}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: "-40px" }}
                  className="mt-7 flex flex-col gap-3 border-t pt-7"
                >
                  <li className="text-xs uppercase tracking-wider text-muted">
                    Sample achievements — replace before publishing
                  </li>
                  {EDUCATION.achievements.map((achievement) => (
                    <motion.li
                      key={achievement}
                      variants={fadeUp(0, 18)}
                      className="flex items-start gap-3 text-sm text-muted"
                    >
                      <Sparkles
                        size={16}
                        className="mt-0.5 shrink-0 text-accent"
                        aria-hidden="true"
                      />
                      {achievement}
                    </motion.li>
                  ))}
                </motion.ul>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

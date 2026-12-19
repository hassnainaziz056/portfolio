"use client";

import { motion } from "framer-motion";
import { fadeUp, staggerContainer } from "@/animations/variants";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  highlight?: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  highlight,
  description,
  align = "left",
  className,
}: SectionHeadingProps) {
  return (
    <motion.div
      variants={staggerContainer(0.12)}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-80px" }}
      className={cn(
        "chapter-heading mb-12 flex w-full flex-col gap-4",
        align === "center"
          ? "items-center text-center"
          : "items-start text-left",
        className,
      )}
    >
      <motion.span variants={fadeUp(0, 20)} className="index-label uppercase">
        {eyebrow}
      </motion.span>
      <motion.h2
        variants={fadeUp(0, 28)}
        className="font-display text-4xl font-normal tracking-[-0.05em] md:text-6xl"
      >
        {title}
        {highlight && (
          <>
            {" "}
            <span className="text-muted">{highlight}</span>
          </>
        )}
      </motion.h2>
      {description && (
        <motion.p
          variants={fadeUp(0, 24)}
          className="max-w-xl text-base text-muted"
        >
          {description}
        </motion.p>
      )}
    </motion.div>
  );
}

"use client";

import type { ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { fadeUp } from "@/animations/variants";
import { cn } from "@/lib/utils";

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  distance?: number;
  once?: boolean;
}

export function Reveal({
  children,
  className,
  delay = 0,
  distance = 32,
  once = true,
}: RevealProps) {
  const reduced = useReducedMotion();
  return (
    <motion.div
      variants={fadeUp(delay, distance)}
      initial={reduced ? false : "hidden"}
      whileInView="visible"
      viewport={{ once, margin: "-80px" }}
      className={cn(className)}
    >
      {children}
    </motion.div>
  );
}

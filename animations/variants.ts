import type { Variants } from "framer-motion";

export const EASE_OUT = [0.22, 1, 0.36, 1] as const;

export function fadeUp(delay = 0, distance = 32): Variants {
  return {
    hidden: { opacity: 0, y: distance },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, delay, ease: EASE_OUT },
    },
  };
}

export function fadeIn(delay = 0): Variants {
  return {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { duration: 0.9, delay, ease: "easeOut" },
    },
  };
}

export function slideIn(direction: "left" | "right", delay = 0): Variants {
  return {
    hidden: { opacity: 0, x: direction === "left" ? -56 : 56 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.8, delay, ease: EASE_OUT },
    },
  };
}

export function scaleIn(delay = 0): Variants {
  return {
    hidden: { opacity: 0, scale: 0.9 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.7, delay, ease: EASE_OUT },
    },
  };
}

export function staggerContainer(stagger = 0.08, delayChildren = 0): Variants {
  return {
    hidden: {},
    visible: {
      transition: { staggerChildren: stagger, delayChildren },
    },
  };
}

export const letterReveal: Variants = {
  hidden: { opacity: 0, y: "60%", rotateX: -40 },
  visible: {
    opacity: 1,
    y: "0%",
    rotateX: 0,
    transition: { duration: 0.7, ease: EASE_OUT },
  },
};

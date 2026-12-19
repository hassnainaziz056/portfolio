"use client";

import { useEffect, useRef } from "react";
import { gsap } from "@/animations/gsap";
import { cn } from "@/lib/utils";

interface SplitWordsProps {
  text: string;
  className?: string;
}

export function SplitWords({ text, className }: SplitWordsProps) {
  const ref = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const words = element.querySelectorAll<HTMLSpanElement>("span[data-word]");
    const tween = gsap.fromTo(
      words,
      { opacity: 0.12, y: 8 },
      {
        opacity: 1,
        y: 0,
        stagger: 0.02,
        ease: "none",
        scrollTrigger: {
          trigger: element,
          start: "top 85%",
          end: "top 35%",
          scrub: 0.5,
        },
      }
    );

    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, [text]);

  return (
    <p ref={ref} className={cn(className)}>
      {text.split(" ").map((word, index) => (
        <span key={index} data-word className="inline-block">
          {word}
          {" "}
        </span>
      ))}
    </p>
  );
}

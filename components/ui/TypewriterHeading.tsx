"use client";

import { useEffect, useState } from "react";

/** Phrases shown one at a time. The second part is drawn in the accent green. */
const PHRASES: [string, string][] = [
  ["Full-stack ", "developer."],
  ["AI ", "developer."],
  ["CS ", "student."],
];
const TEXTS = PHRASES.map(([a, b]) => a + b);
/** What screen readers hear: "Full-stack developer, AI developer, CS student." */
const SPOKEN = `${TEXTS.map((t) => t.replace(/\.$/, "")).join(", ")}.`;

const TYPE_MS = 80;
const DELETE_MS = 40;
const HOLD_FULL_MS = 1800;
const HOLD_EMPTY_MS = 400;

/**
 * Hero heading that types one phrase, erases it, types the next, and loops.
 *
 * Hidden copies of every phrase share one grid cell, so the heading is always
 * as tall as the longest phrase and nothing below it moves. Screen readers get
 * all three phrases once. Typing waits for the preloader to finish, and
 * visitors who prefer reduced motion see the first phrase without animation.
 */
export function TypewriterHeading() {
  const [phrase, setPhrase] = useState(0);
  const [count, setCount] = useState(TEXTS[0].length);
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const root = document.documentElement;
    let timer = 0;
    let index = 0;
    let typed = 0;
    let deleting = false;

    const step = () => {
      const text = TEXTS[index];
      if (!deleting) {
        typed += 1;
        setCount(typed);
        if (typed >= text.length) {
          deleting = true;
          timer = window.setTimeout(step, HOLD_FULL_MS);
          return;
        }
        timer = window.setTimeout(step, TYPE_MS);
      } else {
        typed -= 1;
        setCount(typed);
        if (typed <= 0) {
          deleting = false;
          index = (index + 1) % TEXTS.length;
          setPhrase(index);
          timer = window.setTimeout(step, HOLD_EMPTY_MS);
          return;
        }
        timer = window.setTimeout(step, DELETE_MS);
      }
    };

    const start = () => {
      setAnimate(true);
      setPhrase(0);
      setCount(0);
      timer = window.setTimeout(step, HOLD_EMPTY_MS);
    };

    // Start once the preloader has lifted, so the first phrase isn't typed unseen.
    if (!root.classList.contains("is-preloading")) {
      start();
      return () => window.clearTimeout(timer);
    }
    const observer = new MutationObserver(() => {
      if (!root.classList.contains("is-preloading")) {
        observer.disconnect();
        start();
      }
    });
    observer.observe(root, { attributes: true, attributeFilter: ["class"] });
    return () => {
      observer.disconnect();
      window.clearTimeout(timer);
    };
  }, []);

  const [plain, accent] = PHRASES[phrase];

  return (
    <h1 className="typewriter">
      <span className="sr-only">{SPOKEN}</span>
      {PHRASES.map(([a, b]) => (
        <span className="tw-ghost" aria-hidden="true" key={a + b}>
          {a}
          <span className="tw-accent">{b}</span>
        </span>
      ))}
      <span className="tw-live" aria-hidden="true">
        {plain.slice(0, count)}
        <span className="tw-accent">{accent.slice(0, Math.max(0, count - plain.length))}</span>
        {animate && <i className="tw-caret" />}
      </span>
    </h1>
  );
}

"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { getLenis } from "@/lib/scroll";

/** Shortest time the preloader stays up. */
const MIN_DURATION = 4200;
/** Longest wait for the page to finish loading before revealing it anyway. */
const MAX_DURATION = 6500;
const EASE = [0.76, 0, 0.24, 1] as const;

const FIRST_NAME = "Hassnain";
const LAST_NAME = "Aziz";

/** Boot log lines; each appears once progress reaches `at`. */
const BOOT_LOG = [
  { at: 0, text: "boot portfolio --env=production" },
  { at: 22, text: "load projects  sehatai · mem-os · hybrid-rec · pdc" },
  { at: 48, text: "load experience  verge systems · ssgc" },
  { at: 72, text: "compile interface" },
];

/** Roles shown under the name, switched on a timer (ms after start). */
const ROLES = [
  { at: 0, text: "Full-stack developer" },
  { at: 1400, text: "AI developer" },
  { at: 2800, text: "CS student at FAST" },
];

/** Status label next to the counter, by progress range. */
const STAGES = [
  { until: 22, text: "BOOTING" },
  { until: 48, text: "LOADING PROJECTS" },
  { until: 72, text: "LOADING EXPERIENCE" },
  { until: 100, text: "COMPILING INTERFACE" },
  { until: 101, text: "READY" },
];

/** Gentle ease so the counter never rushes through the middle. */
const easeInOutSine = (t: number) => -(Math.cos(Math.PI * t) - 1) / 2;

/**
 * Full-screen preloader shown on every full page load (at least ~4 s).
 *
 * Rendered on the server so the page never flashes before it appears. It
 * plays a boot log, reveals the name letter by letter, cycles through roles
 * and counts to 100 while the page and fonts load, then lifts away in two
 * layers. Visitors who prefer reduced motion never see it, and a CSS failsafe
 * hides it if JavaScript fails to run.
 */
export function LoadingScreen() {
  const [progress, setProgress] = useState(0);
  const [roleIndex, setRoleIndex] = useState(0);
  const [done, setDone] = useState(false);
  /** True once JS runs; turns off the CSS failsafe that hides a stuck preloader. */
  const [live, setLive] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setDone(true);
      return;
    }

    setLive(true);
    root.classList.add("is-preloading");
    window.scrollTo(0, 0);
    // SmoothScroll creates Lenis in its own effect, which runs after this one.
    const stopLenis = window.setTimeout(() => getLenis()?.stop(), 0);

    let loaded = false;
    const markLoaded = () => {
      loaded = true;
    };
    const pageReady =
      document.readyState === "complete"
        ? Promise.resolve()
        : new Promise<void>((resolve) =>
            window.addEventListener("load", () => resolve(), { once: true }),
          );
    Promise.all([pageReady, document.fonts?.ready]).then(markLoaded, markLoaded);

    const roleTimers = ROLES.slice(1).map((r, i) =>
      window.setTimeout(() => setRoleIndex(i + 1), r.at),
    );

    const start = performance.now();
    let frame = 0;
    let finishTimer = 0;
    const tick = (now: number) => {
      const elapsed = now - start;
      const t = Math.min(1, elapsed / MIN_DURATION);
      // Hold at 96% until the page has actually loaded (or we give up waiting).
      const ready = loaded || elapsed >= MAX_DURATION;
      const eased = easeInOutSine(t) * 100;
      const value = ready ? eased : Math.min(96, eased);
      setProgress(Math.round(value));
      if (ready && t >= 1) {
        setProgress(100);
        finishTimer = window.setTimeout(() => setDone(true), 650);
        return;
      }
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(frame);
      window.clearTimeout(stopLenis);
      window.clearTimeout(finishTimer);
      roleTimers.forEach((id) => window.clearTimeout(id));
      root.classList.remove("is-preloading");
    };
  }, []);

  const release = () => {
    document.documentElement.classList.remove("is-preloading");
    getLenis()?.start();
  };

  const stage = STAGES.find((s) => progress < s.until)?.text ?? "READY";

  return (
    <AnimatePresence onExitComplete={release}>
      {!done && (
        <motion.div
          key="wipe"
          className={`preloader-wipe${live ? " is-live" : ""}`}
          aria-hidden="true"
          exit={{ y: "-100%", transition: { duration: 1, delay: 0.18, ease: EASE } }}
        />
      )}
      {!done && (
        <motion.div
          key="preloader"
          className={`preloader${live ? " is-live" : ""}`}
          aria-hidden="true"
          exit={{ y: "-100%", transition: { duration: 1, ease: EASE } }}
        >
          <div className="preloader-grid" />
          <div
            className="preloader-glow"
            style={{
              opacity: 0.25 + (progress / 100) * 0.75,
              transform: `translate(-50%, -50%) scale(${0.6 + (progress / 100) * 0.6})`,
            }}
          />
          <i className="preloader-corner is-tl" />
          <i className="preloader-corner is-tr" />
          <i className="preloader-corner is-bl" />
          <i className="preloader-corner is-br" />

          <motion.div
            className="preloader-inner"
            exit={{ opacity: 0, y: -60, transition: { duration: 0.6, ease: EASE } }}
          >
            <motion.div
              className="preloader-top"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
            >
              <span>
                <b>HA.</b> PORTFOLIO / ©{new Date().getFullYear()}
              </span>
              <span>KARACHI, PK · 24.86° N 67.00° E</span>
            </motion.div>

            <div className="preloader-center">
              <ol className="preloader-log">
                {BOOT_LOG.map((line, i) => {
                  const visible = progress >= line.at;
                  const next = BOOT_LOG[i + 1]?.at ?? 100;
                  const complete = progress >= next;
                  return (
                    <motion.li
                      key={line.text}
                      initial={false}
                      animate={{ opacity: visible ? 1 : 0, x: visible ? 0 : -12 }}
                      transition={{ duration: 0.4, ease: "easeOut" }}
                      className={complete ? "is-complete" : undefined}
                    >
                      <span className="preloader-prompt">&gt;</span>
                      {line.text}
                      <span className="preloader-status">
                        {complete ? "✓" : visible ? <i className="preloader-caret" /> : null}
                      </span>
                    </motion.li>
                  );
                })}
              </ol>

              <div className="preloader-name">
                {[FIRST_NAME, LAST_NAME].map((word, w) => (
                  <span className="preloader-word" key={word}>
                    {word.split("").map((char, c) => (
                      <span className="preloader-mask" key={c}>
                        <motion.span
                          initial={{ y: "115%", rotate: 6 }}
                          animate={{ y: "0%", rotate: 0 }}
                          transition={{
                            duration: 1,
                            delay: 0.55 + w * 0.3 + c * 0.045,
                            ease: EASE,
                          }}
                        >
                          {char}
                        </motion.span>
                      </span>
                    ))}
                    {w === 1 && (
                      <span className="preloader-mask">
                        <motion.span
                          className="is-accent"
                          initial={{ y: "115%", scale: 0.4 }}
                          animate={{ y: "0%", scale: 1 }}
                          transition={{ duration: 0.8, delay: 1.35, ease: EASE }}
                        >
                          .
                        </motion.span>
                      </span>
                    )}
                  </span>
                ))}
              </div>

              <div className="preloader-role">
                <span className="preloader-role-line" />
                <span className="preloader-roles">
                  <span
                    className="preloader-roles-track"
                    style={{ transform: `translateY(-${roleIndex * 1.3}em)` }}
                  >
                    {ROLES.map((r) => (
                      <span key={r.text}>{r.text}</span>
                    ))}
                  </span>
                </span>
              </div>
            </div>

            <div className="preloader-bottom">
              <div className="preloader-track">
                <span style={{ transform: `scaleX(${progress / 100})` }} />
                <i style={{ left: `${progress}%` }} />
              </div>
              <div className="preloader-meta">
                <span className="preloader-stage">
                  <i className={progress >= 100 ? "is-ready" : undefined} />
                  {stage}
                </span>
                <span className="preloader-count">
                  {String(progress).padStart(3, "0")}
                  <small>%</small>
                </span>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

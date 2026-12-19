import type Lenis from "lenis";

let lenisInstance: Lenis | null = null;

export function setLenis(lenis: Lenis | null): void {
  lenisInstance = lenis;
}

export function getLenis(): Lenis | null {
  return lenisInstance;
}

export function scrollToSection(target: string): void {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    document.querySelector(target)?.scrollIntoView({ behavior: "instant", block: "start" });
    return;
  }
  if (lenisInstance) {
    lenisInstance.scrollTo(target, { offset: -72, duration: 1.4 });
  } else {
    document
      .querySelector(target)
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

export function scrollToTop(): void {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    window.scrollTo({ top: 0, behavior: "instant" });
    return;
  }
  if (lenisInstance) {
    lenisInstance.scrollTo(0, { duration: 1.4 });
  } else {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
}

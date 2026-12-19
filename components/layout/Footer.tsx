"use client";

import { ArrowUp, Heart } from "lucide-react";
import { SITE_CONFIG } from "@/constants/data";
import { scrollToTop } from "@/lib/scroll";
import { MagneticButton } from "@/components/ui/MagneticButton";

export function Footer() {
  return (
    <footer className="relative border-t">
      <div className="section-shell flex flex-col items-center justify-between gap-6 py-10 md:flex-row">
        <p className="text-sm text-muted">
          © {new Date().getFullYear()} {SITE_CONFIG.name}. All rights reserved.
        </p>
        <p className="flex items-center gap-1.5 text-sm text-muted">
          Made with
          <Heart
            size={14}
            className="fill-accent text-accent"
            aria-label="love"
          />
          by <span className="text-foreground">{SITE_CONFIG.name}</span>
        </p>
        <MagneticButton>
          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            className="flex h-11 w-11 items-center justify-center rounded-md border bg-white/[0.03] text-foreground transition-colors duration-300 hover:border-accent/40 hover:text-accent"
          >
            <ArrowUp size={18} />
          </button>
        </MagneticButton>
      </div>
    </footer>
  );
}

"use client";
import { useEffect, useRef, useState } from "react";
import {
  ArrowUpRight,
  ArrowUp,
  Check,
  Copy,
  Github,
  Linkedin,
  Mail,
  Phone,
} from "lucide-react";
import { SITE_CONFIG, SOCIAL_LINKS } from "@/constants/data";
import { scrollToTop } from "@/lib/scroll";

/** "Phone" label that pops up the number (call link + copy) when clicked. */
function PhoneReveal() {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onPointer = (event: PointerEvent) => {
      if (!ref.current?.contains(event.target as Node)) setOpen(false);
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(SITE_CONFIG.phone);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      // Clipboard blocked: the number is still visible to select by hand.
    }
  };

  return (
    <div className="phone-reveal" ref={ref}>
      <button
        type="button"
        aria-expanded={open}
        aria-controls="phone-popover"
        onClick={() => setOpen(!open)}
      >
        Phone
      </button>
      {open && (
        <div id="phone-popover" className="phone-popover" role="dialog" aria-label="Phone number">
          <a href={SITE_CONFIG.phoneHref}>
            <Phone size={14} />
            {SITE_CONFIG.phone}
          </a>
          <button
            type="button"
            onClick={copy}
            aria-label={copied ? "Number copied" : "Copy phone number"}
          >
            {copied ? <Check size={14} /> : <Copy size={14} />}
          </button>
        </div>
      )}
    </div>
  );
}
export function Contact() {
  return (
    <section id="contact" className="contact-section section-shell">
      <div className="contact-panel">
        <div>
          <span className="eyebrow">05 / WHAT’S NEXT?</span>
          <h2>
            Get in touch
            <br />
            by <span>email.</span>
          </h2>
          <p>
            For roles, internships or questions about a project,
            <br className="desktop-break" /> email is the quickest way to reach
            me.
          </p>
          <a
            className="action-primary"
            href={`mailto:${SITE_CONFIG.email}`}
          >
            Email me <ArrowUpRight size={19} />
          </a>
        </div>
        <div className="contact-orbit" aria-hidden="true">
          <div />
          <div />
          <span>
            ha<span>.</span>
          </span>
          <i>
            <ArrowUpRight size={40} />
          </i>
        </div>
      </div>
      <div className="contact-link-row">
        <a href={`mailto:${SITE_CONFIG.email}`}>
          <Mail size={19} />
          {SITE_CONFIG.email}
          <ArrowUpRight size={16} />
        </a>
        <a href={SITE_CONFIG.githubUrl} target="_blank" rel="noreferrer">
          <Github size={19} />
          GitHub
          <ArrowUpRight size={16} />
        </a>
        <a href={SITE_CONFIG.linkedinUrl} target="_blank" rel="noreferrer">
          <Linkedin size={19} />
          LinkedIn
          <ArrowUpRight size={16} />
        </a>
      </div>
      <div className="footer-line">
        <span>© {new Date().getFullYear()} Hassnain Aziz</span>
        <div>
          {SOCIAL_LINKS.filter((item) =>
            ["Instagram", "Phone"].includes(item.label),
          ).map((item) =>
            item.label === "Phone" ? (
              <PhoneReveal key={item.label} />
            ) : (
              <a
                key={item.label}
                href={item.href}
                target="_blank"
                rel="noreferrer"
              >
                {item.label}
              </a>
            ),
          )}
        </div>
        <button onClick={scrollToTop}>
          Back to top <ArrowUp size={15} />
        </button>
      </div>
      <p className="footer-note">
        Built with Next.js, Tailwind CSS and Framer Motion.
      </p>
    </section>
  );
}

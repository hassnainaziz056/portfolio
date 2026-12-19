"use client";

import Image from "next/image";
import { ArrowDown, ArrowUpRight, Code2, Github, MapPin } from "lucide-react";
import { TiltCard } from "@/components/ui/TiltCard";
import { Reveal } from "@/components/ui/Reveal";
import { TypewriterHeading } from "@/components/ui/TypewriterHeading";
import { SITE_CONFIG } from "@/constants/data";

export function Hero() {
  return (
    <section id="home" className="dev-hero section-shell">
      <div className="hero-copy">
        <Reveal distance={16}>
          <p className="hero-intro">Hey, I’m Hasnain Aziz.</p>
          <TypewriterHeading />
          <p className="hero-description">
            Final year of BS Computer Science at FAST NUCES Karachi.
            <br className="desktop-break" /> I build web apps, AI systems and
            tools for developers.
          </p>
          <div className="action-row">
            <a className="action-primary" href="#projects">
              Explore my work <ArrowUpRight size={18} />
            </a>
            <a
              className="action-secondary"
              href={SITE_CONFIG.resumeUrl}
              target="_blank"
              rel="noreferrer"
            >
              View résumé <ArrowUpRight size={16} />
            </a>
          </div>
          <div className="hero-location">
            <span className="location-place"><MapPin size={14} /> Karachi, Pakistan</span>
            <span className="location-context">Class of 2027</span>
          </div>
        </Reveal>
      </div>
      <Reveal className="hero-visual" delay={0.1}>
        <TiltCard maxTilt={5} className="portrait-card">
          <div className="portrait-top">
            <span>FAST NUCES · BS COMPUTER SCIENCE</span>
            <Code2 size={18} />
          </div>
          <div className="portrait-frame">
            <Image
              src="/images/hasnain-avatar.webp"
              alt="Hasnain Aziz wearing a white shirt"
              width={900}
              height={1200}
              priority
              sizes="(max-width: 767px) 90vw, 440px"
            />
            <div className="portrait-fade" />
            <span className="portrait-coordinate">24.8607° N / 67.0011° E</span>
            <span className="portrait-name">
              Hasnain<span>Aziz.</span>
            </span>
          </div>
          <div className="portrait-bottom">
            <span>
              <i /> Working on MEM-OS
            </span>
            <span>HA / 01</span>
          </div>
        </TiltCard>
      </Reveal>
      <div className="hero-foot">
        <a href="#projects">
          <ArrowDown size={16} /> SCROLL TO EXPLORE
        </a>
        <span>
          PYTHON <i /> FASTAPI <i /> REACT <i /> C++
        </span>
        <a href={SITE_CONFIG.githubUrl} target="_blank" rel="noreferrer">
          <Github size={17} /> GitHub <ArrowUpRight size={14} />
        </a>
      </div>
    </section>
  );
}

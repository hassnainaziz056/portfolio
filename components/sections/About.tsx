"use client";
import { ArrowUpRight, GraduationCap, MapPin, Braces } from "lucide-react";
import { ChapterTitle } from "@/components/ui/ChapterTitle";
import { Reveal } from "@/components/ui/Reveal";
import { EDUCATION, SITE_CONFIG } from "@/constants/data";

export function About() {
  return (
    <section id="about" className="portfolio-section section-shell">
      <ChapterTitle
        number="04"
        label="A LITTLE ABOUT ME"
        title={
          <>
            A developer’s mindset.
            <br />
            <span>A human perspective.</span>
          </>
        }
      />
      <div className="about-grid">
        <Reveal className="about-story">
          <p className="about-lead">
            I’m Hasnain, a Computer Science student who cares as much about{" "}
            <strong>how things feel</strong> as how they work.
          </p>
          <p>
            At FAST National University, I’m building a foundation in computer
            science while exploring full-stack development, artificial
            intelligence, and UI/UX. I enjoy breaking complex problems into
            smaller, testable pieces—and connecting them into something people
            can actually use.
          </p>
          <p>
            I’m looking for opportunities to learn from thoughtful engineering
            teams, contribute to meaningful products, and become a better
            builder with every iteration.
          </p>
          <a
            className="action-secondary"
            href={SITE_CONFIG.resumeUrl}
            target="_blank"
            rel="noreferrer"
          >
            View my résumé <ArrowUpRight size={17} />
          </a>
          <div className="about-values">
            <span>
              <Braces size={17} /> Engineering with empathy
            </span>
            <span>
              <MapPin size={17} /> Karachi, Pakistan
            </span>
          </div>
        </Reveal>
        <Reveal className="journey-card">
          <div id="education">
            <span className="eyebrow">
              <GraduationCap size={18} /> EDUCATION
            </span>
            <h3>{EDUCATION.institution}</h3>
            <p>{EDUCATION.degree}</p>
            <span className="education-year">
              2023 <span>────────</span> 2027
            </span>
            <span className="subtle-note">
              A foundation for a lifetime of building.
            </span>
          </div>
          <div className="experience-block">
            <span className="eyebrow">NEXT STEPS</span>
            <h4>Ready for the next challenge.</h4>
            <p>
              Interested in software engineering internships and collaborative
              projects across web development and AI.
            </p>
          </div>
        </Reveal>
      </div>
      <div className="principle-row">
        <span>HOW I APPROACH THE WORK</span>
        <p>Understand the problem.</p>
        <i />
        <p>Build with intention.</p>
        <i />
        <p>Refine the details.</p>
      </div>
    </section>
  );
}

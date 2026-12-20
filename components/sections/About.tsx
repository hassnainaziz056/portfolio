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
            What I study,
            <br />
            <span>and what I build.</span>
          </>
        }
      />
      <div className="about-grid">
        <Reveal className="about-story">
          <p className="about-lead">
            I’m Hassnain, in my final year of Computer Science at FAST NUCES,
            and most interested in <strong>what happens underneath</strong> an
            application.
          </p>
          <p>
            My recent work is on AI systems and the tooling around them:
            retrieval and safety checks in SehatAI, and a shared memory for
            coding assistants in MEM-OS. Courses in operating systems and
            parallel computing pulled me towards threads, scheduling and
            measuring performance.
          </p>
          <p>
            I like to get a simple version working first, then measure it. When
            a result is worse than expected, like the adaptive weighting in our
            recommender, I&rsquo;d rather report it than leave it out.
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
              <Braces size={17} /> Python, TypeScript, C++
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
              Coursework: data structures and algorithms, operating systems,
              databases, networks, AI, software engineering.
            </span>
          </div>
          <div className="experience-block">
            <span className="eyebrow">FINAL-YEAR PROJECT</span>
            <h4>MEM-OS, team of three.</h4>
            <p>
              I built the MCP server, REST API, shared write path, secret
              filter, handoff builder, assistant integrations and Obsidian
              export.
            </p>
          </div>
        </Reveal>
      </div>
      <div className="principle-row">
        <span>HOW I APPROACH THE WORK</span>
        <p>Get it working.</p>
        <i />
        <p>Measure it.</p>
        <i />
        <p>Report what you find.</p>
      </div>
    </section>
  );
}

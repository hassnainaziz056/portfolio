"use client";

import { ArrowUpRight, Briefcase } from "lucide-react";
import { EXPERIENCE } from "@/constants/data";
import { ChapterTitle } from "@/components/ui/ChapterTitle";
import { Reveal } from "@/components/ui/Reveal";

export function Experience() {
  return (
    <section id="experience" className="portfolio-section section-shell">
      <ChapterTitle
        number="02"
        label="EXPERIENCE"
        title={
          <>
            Learning on <span>real teams.</span>
          </>
        }
        description="Internships where I've put what I learn at university to work."
      />
      <ol className="experience-list">
        {EXPERIENCE.map((item) => (
          <li key={`${item.company}-${item.period}`}>
            <Reveal className="experience-row">
              <span className="experience-period">{item.period}</span>
              <div className="experience-body">
                <h3>{item.role}</h3>
                <p className="experience-company">
                  <Briefcase size={15} />
                  {item.company}
                  {item.location && <span>· {item.location}</span>}
                </p>
                {item.description && <p>{item.description}</p>}
              </div>
              {item.url && (
                <a
                  href={item.url}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`${item.company} on LinkedIn`}
                >
                  <ArrowUpRight size={19} />
                </a>
              )}
            </Reveal>
          </li>
        ))}
      </ol>
    </section>
  );
}

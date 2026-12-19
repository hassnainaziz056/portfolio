"use client";

import { useState } from "react";
import { ArrowUpRight, Github, Plus, ArrowRight } from "lucide-react";
import { PROJECTS } from "@/constants/data";
import {
  CASE_STUDIES,
  PROJECT_FILTERS,
  type ProjectFilter,
} from "@/constants/case-studies";
import { ProjectPreview } from "@/components/ui/ProjectPreview";
import { ChapterTitle } from "@/components/ui/ChapterTitle";
import { Reveal } from "@/components/ui/Reveal";

export function Projects() {
  const [filter, setFilter] = useState<ProjectFilter>("All work");
  const [openCase, setOpenCase] = useState<string | null>(null);
  const [archive, setArchive] = useState(false);
  const visible = CASE_STUDIES.filter(
    (item) => filter === "All work" || item.category === filter,
  );
  const featured = new Set(CASE_STUDIES.map((item) => item.project));
  const experiments = PROJECTS.filter(
    (project) => !featured.has(project.title),
  );
  return (
    <section id="projects" className="portfolio-section section-shell">
      <ChapterTitle
        number="01"
        label="SELECTED WORK"
        title={
          <>
            Ideas into <span>interfaces.</span>
          </>
        }
        description="Things I've built, the problems behind them, and the engineering decisions that matter."
      />
      <div className="project-toolbar">
        <div className="filter-list" aria-label="Filter projects">
          {PROJECT_FILTERS.map((item) => (
            <button
              key={item}
              aria-pressed={filter === item}
              onClick={() => {
                setFilter(item);
                setOpenCase(null);
              }}
            >
              {item}
            </button>
          ))}
        </div>
      </div>
      <div className="work-list" aria-live="polite">
        {visible.map((item) => {
          const project = PROJECTS.find((p) => p.title === item.project);
          if (!project) return null;
          const expanded = openCase === item.id;
          const built = item.status === "built";
          return (
            <article className="work-card" key={item.id}>
              <div className={`work-preview preview-${item.id}`}>
                <div className="preview-caption">
                  <span>{item.name}®</span>
                  <span>{item.caption}</span>
                </div>
                <ProjectPreview index={item.preview} />
              </div>
              <div className="work-content">
                <span className="eyebrow">{item.scope}</span>
                <h3>{project.title}</h3>
                <p className="work-subtitle">{item.subtitle}</p>
                <p>{project.description}</p>
                <ul
                  className="tech-pills"
                  aria-label={
                    built ? "Technology stack" : "Proposed technology stack"
                  }
                >
                  {project.tech.map((tech) => (
                    <li key={tech}>{tech}</li>
                  ))}
                </ul>
                <div className="work-links">
                  <button
                    aria-expanded={expanded}
                    aria-controls={`case-${item.id}`}
                    onClick={() => setOpenCase(expanded ? null : item.id)}
                  >
                    {expanded
                      ? "Close breakdown"
                      : built
                        ? "Read the breakdown"
                        : "Explore the concept"}
                    <Plus size={17} className={expanded ? "rotate-45" : ""} />
                  </button>
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`GitHub for ${project.title}${built ? "" : " (placeholder)"}`}
                    >
                      <Github size={18} />
                    </a>
                  )}
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`Live demo of ${project.title}${built ? "" : " (placeholder)"}`}
                    >
                      <ArrowUpRight size={19} />
                    </a>
                  )}
                </div>
              </div>
              <div
                id={`case-${item.id}`}
                className="case-breakdown"
                hidden={!expanded}
              >
                <div>
                  <span className="eyebrow">THE PROBLEM</span>
                  <p>{item.problem}</p>
                </div>
                <div>
                  <span className="eyebrow">
                    {built ? "WHAT I BUILT" : "PROPOSED APPROACH"}
                  </span>
                  <p>{item.approach}</p>
                </div>
                <div>
                  <span className="eyebrow">
                    {built ? "ENGINEERING DECISIONS" : "ENGINEERING CONSIDERATIONS"}
                  </span>
                  <ul>
                    {item.decisions.map((decision) => (
                      <li key={decision}>{decision}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <span className="eyebrow">
                    {built ? "HOW IT WAS VERIFIED" : "WHAT COMES NEXT"}
                  </span>
                  <p>{item.validation}</p>
                </div>
              </div>
            </article>
          );
        })}
      </div>
      <button
        className="archive-button"
        aria-expanded={archive}
        aria-controls="more-projects"
        onClick={() => setArchive(!archive)}
      >
        {archive ? "Hide more projects" : "More projects"}
        <span>{String(experiments.length).padStart(2, "0")}</span>
        <ArrowRight
          size={18}
          className={archive ? "-rotate-90" : "rotate-90"}
        />
      </button>
      <div className="experiment-grid" id="more-projects" hidden={!archive}>
        {experiments.map((project) => (
          <Reveal key={project.title}>
            <article>
              <span className="eyebrow">
                {project.kind ?? "PROJECT"}
              </span>
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <ul className="tech-pills">
                {project.tech.map((tech) => (
                  <li key={tech}>{tech}</li>
                ))}
              </ul>
              <div className="experiment-links">
                {project.liveUrl && (
                  <a href={project.liveUrl} target="_blank" rel="noreferrer">
                    Live demo <ArrowUpRight size={16} />
                  </a>
                )}
                {project.githubUrl && (
                  <a href={project.githubUrl} target="_blank" rel="noreferrer">
                    Source <Github size={16} />
                  </a>
                )}
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

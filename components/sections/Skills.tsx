"use client";
import { SKILL_CATEGORIES } from "@/constants/data";
import { ChapterTitle } from "@/components/ui/ChapterTitle";
import { Reveal } from "@/components/ui/Reveal";

const descriptions: Record<string, string> = {
  Frontend: "This site, Campus AI, and the SehatAI patient pages.",
  Backend: "Most of my projects: SehatAI and the MEM-OS REST API are FastAPI.",
  Databases: "SQLite in MEM-OS and SehatAI; MySQL for a Flask course project.",
  "Systems & tools": "OpenMP in the image-processing studio, pthreads in an OS project.",
  AI: "Retrieval, local embeddings and small models, in SehatAI and MEM-OS.",
};
export function Skills() {
  return (
    <section id="skills" className="portfolio-section section-shell">
      <ChapterTitle
        number="03"
        label="MY TOOLKIT"
        title={
          <>
            What I&rsquo;ve used,
            <br />
            <span>and where.</span>
          </>
        }
        description="Only tools that appear in the projects above or on my CV."
      />
      <div className="toolkit-grid">
        {SKILL_CATEGORIES.map((category, index) => {
          const Icon = category.icon;
          return (
            <Reveal key={category.title} delay={index * 0.04}>
              <article className="toolkit-card">
                <div className="toolkit-top">
                  <Icon size={23} />
                  <span>0{index + 1}</span>
                </div>
                <h3>
                  {category.title === "AI" ? "AI & retrieval" : category.title}
                </h3>
                <p>{descriptions[category.title]}</p>
                <ul className="tech-pills">
                  {category.skills.map((skill) => (
                    <li key={skill}>{skill}</li>
                  ))}
                </ul>
              </article>
            </Reveal>
          );
        })}
        <Reveal delay={0.2}>
          <aside className="learning-card">
            <span className="eyebrow">CURRENTLY</span>
            <h3>
              Finishing
              <br />
              MEM-OS.
            </h3>
            <p>
              Next on the list: a blind test set for the secret filter, written
              by a teammate, so its 40/40 score can be checked properly.
            </p>
            <span className="learning-signature">final-year project · FAST NUCES</span>
          </aside>
        </Reveal>
      </div>
    </section>
  );
}

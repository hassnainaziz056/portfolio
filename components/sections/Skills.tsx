"use client";
import { SKILL_CATEGORIES } from "@/constants/data";
import { ChapterTitle } from "@/components/ui/ChapterTitle";
import { Reveal } from "@/components/ui/Reveal";

const descriptions: Record<string, string> = {
  Frontend:
    "Responsive interfaces. Thoughtful interaction. Accessible by design.",
  Backend: "APIs, application logic, and the systems behind the interface.",
  Databases: "Structuring data and connecting it to useful experiences.",
  Tools: "A practical workflow from the first sketch to deployment.",
  AI: "Exploring intelligent features with a product-first mindset.",
};
export function Skills() {
  return (
    <section id="skills" className="portfolio-section section-shell">
      <ChapterTitle
        number="03"
        label="MY TOOLKIT"
        title={
          <>
            Across the stack.
            <br />
            <span>Beyond the surface.</span>
          </>
        }
        description="The technologies in my learning and building toolkit. No arbitrary proficiency bars—just the tools and where they fit."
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
                  {category.title === "AI"
                    ? "AI & intelligence"
                    : category.title}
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
            <span className="eyebrow">THE NEXT COMMIT</span>
            <h3>
              Stay curious.
              <br />
              Keep building.
            </h3>
            <p>
              Currently interested in system design, reliable AI products, and
              the details that make software feel effortless.
            </p>
            <span className="learning-signature">progress &gt; perfection</span>
          </aside>
        </Reveal>
      </div>
    </section>
  );
}

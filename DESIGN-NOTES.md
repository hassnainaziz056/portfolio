# Hassnain Aziz — developer portfolio

## Current direction
Dark graphite, mint highlights, local Inter and Space Grotesk fonts, a consistent 1320px content container, restrained borders, and responsive content-first sections. This replaces the previous CRT/retro concept. The active page composition is app/page.tsx; unused components were removed in December 2026.

## Research
- https://brittanychiang.com/ — clear engineering positioning, readable project/experience descriptions, direct résumé access.
- https://www.joshwcomeau.com/ — personal identity, thoughtful small interactions, and technical content.
The site uses original layout, copy, and artwork rather than copying these references.

## Content and customization
- constants/data.ts: personal information, skills, project cards, experience, education, external links.
- constants/case-studies.ts: the breakdown panels (problem, how it works, decisions, results) for the four main projects.
- components/sections: Hero, Projects, Experience, Skills, About, Contact are the active sections.
- components/ui/ProjectPreview.tsx: code-rendered illustrations of each project. The MEM-OS commands and PDC numbers are real; the chat and recipe rows are labelled as examples.
- app/globals.css: semantic colors, spacing, typography, surfaces, responsive rules.
- public/images/hassnain-avatar.webp: portrait used in the hero, from the user's own photograph (see hassnain-avatar-notes.md).
- public/fonts: self-hosted fonts with OFL license files.

Project filters and case-study disclosure buttons are keyboard-operable native buttons. The avatar tilt is disabled on coarse pointers and with reduced motion. The page respects reduced-motion preferences. Below-fold reveal animations use Framer Motion; Lenis/GSAP drive smooth scrolling.

## Content rules
Every project fact on the page matches the project's repository: READMEs, docs/benchmarks.md (MEM-OS), results/ (recommender) and the PDC README's measured results. Team projects say so, and the MEM-OS write-up names which parts Hassnain built. Results that went against expectations stay in (embeddings on the database task, popularity winning NDCG@10, the negative filter's 0.90x). Experience text comes from the CV. No testimonials, statistics, awards or placeholder links.

Email, phone, LinkedIn, Instagram and GitHub links are real. The résumé buttons open public/Hassnain_Aziz_CV.pdf, built from cv/cv.html with `npm run cv`. The site is deployed on Vercel at https://hasnainaziz-portfolio.vercel.app (SITE_CONFIG.url); pushes to main redeploy it.

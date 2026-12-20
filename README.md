# Hassnain Aziz — Portfolio

Personal site of Hassnain Aziz, live at https://hasnainaziz-portfolio.vercel.app. Built with
Next.js 16, React 19, TypeScript, Tailwind CSS, Framer Motion, GSAP and Lenis.

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Editing content

- `constants/data.ts`: name, links, skills, project cards, experience, education.
- `constants/case-studies.ts`: the "Read the breakdown" panels of the four main projects
  (problem, how it works, decisions, results).
- `cv/cv.html`: source of `public/Hassnain_Aziz_CV.pdf`. Edit it, then run `npm run cv`.

Every project fact should match the project's repository. Measured numbers come from each
repo's README or results files.

## Structure

```
app/            layout, page, globals.css, robots, sitemap, OG image
components/
  layout/       Navbar
  sections/     Hero, Projects, Experience, Skills, About, Contact
  fx/           ScrollProgress
  providers/    SmoothScroll (Lenis + GSAP), LoadingScreen
  ui/           button, MagneticButton, TiltCard, Reveal, ChapterTitle, ProjectPreview
animations/     GSAP setup, Framer Motion variants
constants/      data.ts, case-studies.ts
hooks/          media query / reduced motion hooks
lib/            utils (cn), Lenis scroll helpers
```

## Production build

```bash
npm run build
npm start
```

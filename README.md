# Hasnain Aziz — Portfolio

A premium, dark, highly interactive developer portfolio built with Next.js 15, React 19, TypeScript, Tailwind CSS, Framer Motion, GSAP, Lenis smooth scroll, and React Three Fiber.

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Customizing content

Almost everything lives in one file: **`constants/data.ts`**.

- `SITE_CONFIG` — name, role, email, phone, location, site URL, resume URL
- `HERO_TITLES` / `HERO_INTRO` — rotating hero titles and intro line
- `ABOUT` — bio paragraphs, education, location
- `SKILL_CATEGORIES` — skill groups and items
- `PROJECTS` — project cards (title, description, tech, image, live/GitHub links)
- `EXPERIENCE`, `EDUCATION`, `STATS`, `TESTIMONIALS`, `SOCIAL_LINKS`

All placeholder links currently point to `https://google.com` — replace them with your real URLs.

### Images

- Profile photo: drop your photo at `public/images/profile.jpg` (a generated placeholder is shown until it exists).
- Project covers: replace the SVGs in `public/images/projects/` (or point `PROJECTS[n].image` at your own files).

### Theme

Colors, gradients, shadows, and keyframes are defined in `tailwind.config.ts`; global styles and utilities (glass, text-gradient, grid overlay) in `app/globals.css`.

## Structure

```
app/            layout, page, globals.css, robots, sitemap, OG image
components/
  layout/       Navbar, Footer
  sections/     Hero, About, Skills, Projects, Experience, Education,
                Achievements, Testimonials, Contact
  fx/           CursorFollower, MouseGlow, ScrollProgress, Particles, GradientBlobs
  providers/    SmoothScroll (Lenis + GSAP), LoadingScreen
  three/        HeroScene (React Three Fiber)
  ui/           button, badge, MagneticButton, TiltCard, Reveal,
                SectionHeading, SplitWords
animations/     GSAP setup, Framer Motion variants
constants/      data.ts — all site content
hooks/          media query / reduced motion hooks
lib/            utils (cn), Lenis scroll helpers
```

## Production build

```bash
npm run build
npm start
```

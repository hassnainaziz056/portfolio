# Hasnain Aziz — developer portfolio

## Current direction
Dark graphite, mint highlights, local Inter and Space Grotesk fonts, a consistent 1320px content container, restrained borders, and responsive content-first sections. This replaces the previous CRT/retro concept. Previous unmounted components remain in the repository for reference; the active page composition is app/page.tsx.

## Research
- https://brittanychiang.com/ — clear engineering positioning, readable project/experience descriptions, direct résumé access.
- https://www.joshwcomeau.com/ — personal identity, thoughtful small interactions, and technical content.
The site uses original layout, copy, and artwork rather than copying these references.

## Content and customization
- constants/data.ts: personal information, skills, project descriptions, proposed stacks, external destinations.
- constants/case-studies.ts: filters, sample problems, proposed approaches, engineering considerations, and validation next steps.
- components/sections: Hero, Projects, Skills, About, Contact are the active sections.
- components/ui/ProjectPreview.tsx: local code-rendered product concept illustrations.
- app/globals.css: semantic colors, spacing, typography, surfaces, responsive rules.
- public/images/hasnain-avatar.webp: current transparent portrait used in the hero, based on the user's supplied photograph.
- public/images/hasnain-cutout.png: full-resolution transparent cutout.
- public/images/hasnain-avatar-notes.md: extraction prompt and provenance.
- public/images/developer-avatar.webp: previous placeholder, no longer displayed.
- public/images/developer-avatar.png: full-resolution generated source.
- public/fonts: self-hosted fonts with OFL license files.

Project filters and case-study disclosure buttons are keyboard-operable native buttons. The avatar tilt is disabled on coarse pointers and with reduced motion. The page respects reduced-motion preferences and uses no continuously rendering WebGL canvas. Below-fold reveal animations use Framer Motion; Lenis/GSAP drive smooth scrolling.

## Honesty and launch readiness
Email (mailto:hassnainaziz0315@gmail.com), phone, LinkedIn, Instagram and the GitHub profile link are real. The résumé buttons open public/Hasnain_Aziz_CV.pdf, built from cv/cv.html (a rebuild of the user's Desktop CV with "AI Developer" added). Edit cv/cv.html and run `npm run cv` to regenerate it. The site is deployed on Vercel at https://hasnainaziz-portfolio.vercel.app (SITE_CONFIG.url); pushes to main redeploy it. These must be replaced before job applications. The four built projects (SehatAI, MEM-OS, Explainable Hybrid Recommender, Parallel Image Processing Studio) are real work: their GitHub links are real, their breakdowns describe what each repository implements, and the PDC preview and recommender latency figures come from those repos' READMEs. The chat, handoff and recipe content inside the previews is illustrative. The archive holds three more real repositories: Campus AI, Flight Booking System (OS) and DFA Visualizer (TOA). The Experience section lists two real internships supplied by the user (AI Intern at Verge Systems Ltd, Jul–Aug 2026; IT Intern at SSGC Hyderabad, Jun–Jul 2026), without descriptions until the user provides them; invented statistics, endorsements, and academic achievements are not presented in the active page. FAST education dates come from the user's supplied information.

The current avatar uses the user's supplied photo with AI-assisted background removal. The earlier generated placeholder is no longer displayed. No hiring outcome is guaranteed by this design.

## Avatar generation
Generated with the built-in image-generation tool, then converted to a 900px WebP with Sharp for delivery. Original asset preserved.

Prompt:
Use case: stylized-concept. Asset type: square developer portfolio avatar illustration. Create a premium 3D clay-render portrait of a fictional young adult South Asian male software developer, warm medium brown skin, short thick wavy black hair with a tidy side part, subtle short stubble, friendly confident expression, tasteful thin black round glasses, wearing a plain charcoal crewneck sweatshirt. Bust from mid chest up, straight-on with a very slight three-quarter turn, looking at camera. Mature designer-toy sculptural style, beautifully rendered soft materials and dimensional forms, not photoreal, not childish, sophisticated and approachable. Solid dark charcoal-green background #101816 with a very subtle muted sage circular studio halo behind the head. Soft large studio key light and delicate mint rim light. Large centered head and shoulders, generous 12 percent breathing room above hair and to sides. No text, no logo, no watermark, no laptop, no hands. This is a fictional placeholder avatar, not a likeness of a real person.

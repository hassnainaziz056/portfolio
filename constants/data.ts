import {
  Braces,
  Brain,
  Database,
  Github,
  Instagram,
  Linkedin,
  Mail,
  Phone,
  Server,
  Wrench,
  type LucideIcon,
} from "lucide-react";

export const SITE_CONFIG = {
  name: "Hasnain Aziz",
  initials: "HA",
  url: "https://portfolio-henna-three-xzxqga8uqx.vercel.app",
  role: "Full Stack & AI Developer",
  description:
    "Portfolio of Hasnain Aziz — Computer Science student at FAST National University, full stack developer, and AI developer building beautiful digital experiences, modern web applications, and intelligent AI-powered products.",
  email: "hassnainaziz0315@gmail.com",
  githubUrl: "https://github.com/hassnainaziz056",
  linkedinUrl: "https://www.linkedin.com/in/hassnain-aziz-1a1925286/",
  phone: "0327 3848626",
  phoneHref: "tel:+923273848626",
  instagramUrl: "https://www.instagram.com/hassnain__aziz/",
  location: "Karachi, Pakistan",
  resumeUrl: "/Hasnain_Aziz_CV.pdf",
} as const;

export interface NavLink {
  label: string;
  href: string;
}

export const NAV_LINKS: NavLink[] = [
  { label: "Home", href: "#home" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Skills", href: "#skills" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export const HERO_TITLES = [
  "Computer Science Student",
  "Full Stack Developer",
  "AI Developer",
] as const;

export const HERO_INTRO =
  "I build beautiful digital experiences, modern web applications, and intelligent AI-powered products.";

export const ABOUT = {
  paragraphs: [
    "I'm Hasnain Aziz, a passionate Computer Science student at FAST National University with an obsession for building products that feel effortless. My work lives at the intersection of full-stack development, artificial intelligence, and thoughtful UI/UX design.",
    "Curiosity drives everything I do. Whether I'm architecting a web application end to end, experimenting with large language models, or refining a micro-interaction until it feels just right, I approach every problem as a chance to learn something new and ship something better.",
    "I believe great software is equal parts engineering and empathy — solving real problems for real people while sweating the details that make an experience memorable. I'm continuously learning, continuously building, and always looking for the next hard problem.",
  ],
  education: {
    degree: "Bachelor of Science in Computer Science",
    institution: "FAST National University",
    period: "2023 – 2027",
  },
  location: "Karachi, Pakistan",
  imageSrc: "/images/profile.jpg",
  imageFallback: "/images/profile-placeholder.svg",
} as const;

export interface SkillCategory {
  title: string;
  icon: LucideIcon;
  accent: string;
  skills: string[];
}

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: "Frontend",
    icon: Braces,
    accent: "#6EE7FF",
    skills: [
      "React",
      "Next.js",
      "TypeScript",
      "Tailwind",
      "JavaScript",
      "HTML",
      "CSS",
    ],
  },
  {
    title: "Backend",
    icon: Server,
    accent: "#A855F7",
    skills: ["Node.js", "Express", "Python", "Flask", "Java"],
  },
  {
    title: "Databases",
    icon: Database,
    accent: "#3B82F6",
    skills: ["MySQL", "MongoDB", "Firebase"],
  },
  {
    title: "Tools",
    icon: Wrench,
    accent: "#34D399",
    skills: ["Git", "GitHub", "VS Code", "Figma", "Vercel"],
  },
  {
    title: "AI",
    icon: Brain,
    accent: "#F472B6",
    skills: ["Machine Learning", "LLMs", "Prompt Engineering", "OpenAI APIs"],
  },
];

export interface Project {
  title: string;
  description: string;
  tech: string[];
  /** Label shown on archive cards, e.g. "COURSE PROJECT". Defaults to "PROJECT". */
  kind?: string;
  image?: string;
  /** Omit when there is no public demo. */
  liveUrl?: string;
  /** Omit when the repository is not public. */
  githubUrl?: string;
}

export const PROJECTS: Project[] = [
  {
    title: "SehatAI",
    description:
      "A patient-facing medical assistant that answers health questions from a curated knowledge base instead of letting a small language model improvise. Emergencies are caught before the model runs and get a fixed response that always includes the 1122 number.",
    tech: [
      "Python",
      "FastAPI",
      "Qwen2.5-0.5B",
      "ChromaDB",
      "Sentence Transformers",
      "SQLAlchemy",
      "JWT",
    ],
    githubUrl: "https://github.com/hassnainaziz056/SehatAI",
  },
  {
    title: "MEM-OS",
    description:
      "Persistent project memory shared across AI coding assistants. Decisions, failed attempts and open tasks saved in Claude Code are picked up by Cursor, Copilot, Antigravity, Kilo Code or OpenCode, so work continues when one free allowance runs out.",
    tech: ["Python", "MCP", "FastAPI", "SQLite", "FAISS", "Sentence Transformers", "GitPython"],
    githubUrl: "https://github.com/hassnainaziz056/mem-os",
  },
  {
    title: "Explainable Hybrid Recommender",
    description:
      "A recommender for Food.com recipes and MovieLens 100K that blends k-NN collaborative filtering with TF-IDF content matching, weights the two per user, and explains every recommendation in plain English.",
    tech: ["Python", "pandas", "scikit-learn", "Streamlit", "k-NN CF", "TF-IDF"],
    githubUrl: "https://github.com/hassnainaziz056/explainable-hybrid-recommender",
  },
  {
    title: "Parallel Image Processing Studio",
    description:
      "A desktop app that runs eight image filters in a C++17 engine, sequentially and with OpenMP, then measures, verifies and explains the speedup with thread-scaling benchmarks, scheduling comparisons and Amdahl's-law fits.",
    tech: ["C++17", "OpenMP", "Python", "Tkinter", "ctypes", "Matplotlib"],
    githubUrl: "https://github.com/hassnainaziz056/PDC_Image_Processing",
  },
  {
    title: "Campus AI",
    kind: "WEB APP",
    description:
      "A student management system with an AI assistant built on Google's Gemini API, deployed as a React single-page app on Vercel.",
    tech: ["React", "TypeScript", "Vite", "Gemini API", "Tailwind"],
    liveUrl: "https://campus-ai-flax.vercel.app",
    githubUrl: "https://github.com/hassnainaziz056/campus_ai",
  },
  {
    title: "Flight Booking System",
    kind: "OPERATING SYSTEMS PROJECT",
    description:
      "A concurrent seat-booking simulator in C. Customer threads hold and confirm seats under a mutex, a semaphore limits active customers, and unconfirmed holds expire after a timeout.",
    tech: ["C", "pthreads", "Semaphores", "Mutexes", "Make"],
    githubUrl: "https://github.com/hassnainaziz056/OS-project",
  },
  {
    title: "DFA Visualizer",
    kind: "THEORY OF AUTOMATA PROJECT",
    description:
      "A desktop tool for building deterministic finite automata: define states, alphabet and transitions, add dead states automatically, draw the graph, and test whether strings are accepted.",
    tech: ["Python", "Tkinter", "Graphviz", "Pillow"],
    githubUrl: "https://github.com/hassnainaziz056/TOA-Project",
  },
];

export interface ExperienceItem {
  role: string;
  company: string;
  location?: string;
  period: string;
  /** One or two sentences on what you worked on. Hidden when empty. */
  description?: string;
  url?: string;
}

export const EXPERIENCE: ExperienceItem[] = [
  {
    role: "AI Intern",
    company: "Verge Systems Ltd",
    period: "Jul – Aug 2026",
    url: "https://www.linkedin.com/company/verge-systems/",
  },
  {
    role: "Intern",
    company: "Sui Southern Gas Company (SSGC)",
    location: "Hyderabad",
    period: "Jun – Jul 2026",
    url: "https://www.linkedin.com/company/sui-southern-gas-company-limited/",
  },
];

export const EDUCATION = {
  institution: "FAST National University",
  degree: "Bachelor of Science in Computer Science",
  period: "2023 – 2027",
  achievements: [
    "Dean's List honoree for academic excellence",
    "Core member of the university programming society",
    "Finalist in multiple inter-university hackathons",
  ],
} as const;

export interface Stat {
  value: number;
  suffix: string;
  label: string;
}

export const STATS: Stat[] = [
  { value: 10, suffix: "+", label: "Projects" },
  { value: 5, suffix: "+", label: "Technologies" },
  { value: 1000, suffix: "+", label: "Hours Coding" },
  { value: 3, suffix: "+", label: "Hackathons" },
];

export interface Testimonial {
  name: string;
  role: string;
  quote: string;
  initials: string;
  accent: string;
}

export const TESTIMONIALS: Testimonial[] = [
  {
    name: "Sarah Ahmed",
    role: "Product Manager, ABC Technologies",
    quote:
      "Hasnain has a rare combination of engineering rigor and design taste. Every feature he touched shipped faster and felt noticeably more polished.",
    initials: "SA",
    accent: "#6EE7FF",
  },
  {
    name: "Daniyal Khan",
    role: "Founder, XYZ Studio",
    quote:
      "He took vague creative briefs and turned them into interfaces our clients loved. Reliable, curious, and genuinely fun to build with.",
    initials: "DK",
    accent: "#A855F7",
  },
  {
    name: "Maria Siddiqui",
    role: "Teaching Assistant, FAST University",
    quote:
      "One of the most driven students I've worked with. He doesn't just complete projects — he studies why things work and makes them better.",
    initials: "MS",
    accent: "#3B82F6",
  },
];

export interface SocialLink {
  label: string;
  href: string;
  icon: LucideIcon;
}

export const SOCIAL_LINKS: SocialLink[] = [
  { label: "Email", href: `mailto:${SITE_CONFIG.email}`, icon: Mail },
  { label: "Phone", href: SITE_CONFIG.phoneHref, icon: Phone },
  { label: "LinkedIn", href: SITE_CONFIG.linkedinUrl, icon: Linkedin },
  { label: "GitHub", href: SITE_CONFIG.githubUrl, icon: Github },
  { label: "Instagram", href: SITE_CONFIG.instagramUrl, icon: Instagram },
];

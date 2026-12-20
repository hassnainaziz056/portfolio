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
  name: "Hassnain Aziz",
  initials: "HA",
  url: "https://hasnainaziz-portfolio.vercel.app",
  role: "Full Stack & AI Developer",
  description:
    "Hassnain Aziz, a final-year BS Computer Science student at FAST NUCES Karachi. Projects in AI systems, developer tools, recommender systems and parallel computing, including MEM-OS, shared memory for AI coding assistants.",
  email: "hassnainaziz0315@gmail.com",
  githubUrl: "https://github.com/hassnainaziz056",
  linkedinUrl: "https://www.linkedin.com/in/hassnain-aziz-1a1925286/",
  phone: "0327 3848626",
  phoneHref: "tel:+923273848626",
  instagramUrl: "https://www.instagram.com/hassnain__aziz/",
  location: "Karachi, Pakistan",
  resumeUrl: "/Hassnain_Aziz_CV.pdf",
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
    skills: ["React", "Next.js", "TypeScript", "JavaScript", "Tailwind CSS", "HTML", "CSS"],
  },
  {
    title: "Backend",
    icon: Server,
    accent: "#A855F7",
    skills: ["Python", "FastAPI", "Flask", "Django", "Node.js", "REST APIs", "SQLAlchemy"],
  },
  {
    title: "Databases",
    icon: Database,
    accent: "#3B82F6",
    skills: ["MySQL", "PostgreSQL", "SQLite", "Schema design", "3NF normalisation"],
  },
  {
    title: "Systems & tools",
    icon: Wrench,
    accent: "#34D399",
    skills: ["C", "C++17", "OpenMP", "POSIX threads", "Git", "Linux", "Vercel"],
  },
  {
    title: "AI",
    icon: Brain,
    accent: "#F472B6",
    skills: [
      "Retrieval (RAG)",
      "sentence-transformers",
      "ChromaDB",
      "FAISS",
      "Hugging Face Transformers",
      "scikit-learn",
      "MCP",
    ],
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
      "A health assistant for rural patients. Answers come from 13 curated medical documents and the patient's own history, and a small model (Qwen2.5-0.5B) only writes the reply once three checks have passed. Emergency symptoms skip the model entirely and get a fixed response with the 1122 number.",
    tech: [
      "Python",
      "FastAPI",
      "Qwen2.5-0.5B",
      "ChromaDB",
      "sentence-transformers",
      "SQLAlchemy",
      "SQLite",
      "JWT",
    ],
    githubUrl: "https://github.com/hassnainaziz056/SehatAI",
  },
  {
    title: "MEM-OS",
    description:
      "My final-year project. A local memory layer that AI coding assistants share through an MCP server: decisions, failed attempts and open tasks saved from Claude Code are there when the same project is opened in Cursor, Copilot, Antigravity, Kilo Code or OpenCode. Everything stays in one SQLite file inside the project.",
    tech: ["Python", "MCP", "FastAPI", "SQLite", "sentence-transformers", "FAISS", "watchdog", "GitPython"],
    githubUrl: "https://github.com/hassnainaziz056/mem-os",
  },
  {
    title: "Explainable Hybrid Recommender",
    description:
      "Recipe and movie recommendations (Food.com, MovieLens 100K) from k-NN collaborative filtering and TF-IDF content matching, mixed with a per-user weight. Every suggestion comes with a plain-English reason, and the write-up reports where the hybrid lost to simpler baselines.",
    tech: ["Python", "pandas", "scikit-learn", "Streamlit", "k-NN CF", "TF-IDF"],
    githubUrl: "https://github.com/hassnainaziz056/explainable-hybrid-recommender",
  },
  {
    title: "Parallel Image Processing Studio",
    description:
      "Eight image filters in C++17, each with a sequential and an OpenMP version that produce bit-identical output. A Tkinter app benchmarks them across thread counts, image sizes and OpenMP schedules, and fits Amdahl's law to the measured speedups.",
    tech: ["C++17", "OpenMP", "Python", "Tkinter", "ctypes", "Matplotlib", "pytest"],
    githubUrl: "https://github.com/hassnainaziz056/PDC_Image_Processing",
  },
  {
    title: "Campus AI",
    kind: "WEB APP",
    description:
      "A student management app with an assistant built on Google's Gemini API. React single-page app, deployed on Vercel.",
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
    description:
      "Worked on SehatAI, a healthcare assistant (see Selected work): backend features and AI/API integration in Python, with REST APIs and Git/GitHub in a team.",
    url: "https://www.linkedin.com/company/verge-systems/",
  },
  {
    role: "IT Intern",
    company: "Sui Southern Gas Company (SSGC)",
    location: "Hyderabad",
    period: "Jun – Jul 2026",
    description:
      "Hands-on exposure to IT operations and corporate workflows at a large public-sector utility.",
    url: "https://www.linkedin.com/company/sui-southern-gas-company-limited/",
  },
];

export const EDUCATION = {
  institution: "FAST NUCES, Karachi",
  degree: "BS Computer Science",
  period: "2023 – 2027",
} as const;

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

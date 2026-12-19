export type TerminalPage = "intro" | "about" | "work" | "contact";

export const TERMINAL_PAGES: Record<
  TerminalPage,
  {
    command: string;
    title: string;
    lines: string[];
    destination: string;
    action: string;
  }
> = {
  intro: {
    command: "hello_world()",
    title: "HELLO, HUMAN.",
    lines: [
      "I'm Hasnain. I build things for the web.",
      "A little code. A lot of curiosity.",
      "Welcome to my corner of the internet.",
    ],
    destination: "#projects",
    action: "Explore the work",
  },
  about: {
    command: "whoami",
    title: "CURIOUS BY DEFAULT.",
    lines: [
      "Computer Science / FAST University",
      "Karachi, Pakistan / Class of 2027",
      "Full stack. Creative code. AI experiments.",
    ],
    destination: "#about",
    action: "Meet the developer",
  },
  work: {
    command: "ls ./experiments",
    title: "IDEAS IN MOTION.",
    lines: [
      "01  SEHATAI   / Grounded health answers",
      "02  MEM-OS    / Shared AI memory",
      "03  HYBRID    / Explainable recommendations",
    ],
    destination: "#projects",
    action: "View my projects",
  },
  contact: {
    command: "connect --human",
    title: "LET'S MAKE IT REAL.",
    lines: [
      "An interesting problem? A new idea?",
      "I'm always up for a good conversation.",
      "Let's see what we can build together.",
    ],
    destination: "#contact",
    action: "Start a conversation",
  },
};

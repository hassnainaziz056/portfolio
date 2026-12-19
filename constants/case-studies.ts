export type ProjectFilter =
  | "All work"
  | "AI"
  | "Systems";
export const PROJECT_FILTERS: ProjectFilter[] = [
  "All work",
  "AI",
  "Systems",
];

/**
 * "built": a real project with source code. Its breakdown describes what was
 * actually implemented and measured.
 * "concept": a design exploration; its breakdown describes a proposal.
 */
export type CaseStudyStatus = "built" | "concept";

export interface CaseStudy {
  id: string;
  /** Title of the matching entry in PROJECTS (constants/data.ts). */
  project: string;
  status: CaseStudyStatus;
  category: Exclude<ProjectFilter, "All work">;
  name: string;
  subtitle: string;
  scope: string;
  /** Which illustration ProjectPreview renders. */
  preview: number;
  /** Short label shown top-right of the preview. */
  caption: string;
  problem: string;
  approach: string;
  decisions: string[];
  validation: string;
}

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: "sehatai",
    project: "SehatAI",
    status: "built",
    category: "AI",
    name: "SEHATAI",
    subtitle: "Health answers that stay grounded.",
    scope: "AI healthcare assistant / Full stack",
    preview: 3,
    caption: "RAG + SAFETY LAYERS",
    problem:
      "A small language model asked about symptoms will happily guess, soften urgent advice, or answer questions that have nothing to do with health. For a patient that is worse than no answer.",
    approach:
      "Retrieval-augmented chat over a curated medical knowledge base (multilingual MiniLM embeddings in ChromaDB, Qwen2.5-0.5B-Instruct for generation), behind a FastAPI backend with JWT auth, patient profiles, medicines, history and a dashboard.",
    decisions: [
      "Red-flag detection runs before scope checks, retrieval and the model, and returns a fixed response so the 1122 number and helpline can never be reworded or dropped.",
      "Three-layer scope guard: system prompt, a word-boundary keyword gate, and a retrieval distance threshold that refuses rather than answering without a confident source.",
      "Vague complaints like \"I am sick\" get a follow-up question instead of a guessed diagnosis.",
    ],
    validation:
      "An evaluation runner and scoring template check answers against a fixed question set; API, auth and database layers have their own tests.",
  },
  {
    id: "memos",
    project: "MEM-OS",
    status: "built",
    category: "Systems",
    name: "MEM-OS",
    subtitle: "Switch assistants without losing the thread.",
    scope: "Developer tooling / Final year project",
    preview: 4,
    caption: "MCP SERVER + CLI",
    problem:
      "Students on free AI allowances hop between assistants mid-task, and each new one starts with no idea what was decided, what already failed, or what is left to do.",
    approach:
      "An MCP server and CLI that store decisions, failed attempts and tasks per project in SQLite. `memos init` wires up Claude Code, Cursor, Copilot, Antigravity, Kilo Code and OpenCode; `build_handoff` gives the next assistant a brief, and `memos watch` records file, commit and branch changes.",
    decisions: [
      "One memory database per project, so assistants never mix projects up.",
      "Re-running init is safe: it only touches its own block in CLAUDE.md and AGENTS.md and keeps other MCP servers in config files.",
      "The REST API listens on 127.0.0.1 only because it has no login, and shares its rules with the MCP tools.",
      "An auto-refreshing Obsidian vault shows memories, files and commits as a graph.",
    ],
    validation:
      "Pass condition for handoff: tell Claude Code to use JWT for auth, then say only \"continue the auth work\" in Cursor. Cursor must call build_handoff on its own and follow the decision.",
  },
  {
    id: "recommender",
    project: "Explainable Hybrid Recommender",
    status: "built",
    category: "AI",
    name: "HYBRID REC",
    subtitle: "Recommendations that explain themselves.",
    scope: "Recommender systems / Machine learning",
    preview: 5,
    caption: "FOOD.COM + MOVIELENS",
    problem:
      "Black-box recommenders can't tell a user why something was suggested, and collaborative filtering breaks down for users with few ratings.",
    approach:
      "Mean and popularity baselines, user- and item-based k-NN collaborative filtering, and TF-IDF content filtering, combined with a per-user weight α = n / (n + k₀) that leans on content for new users and on CF for heavy ones. A Streamlit app shows explanations, compares five models, and filters recipes by diet, prep time, calories and pantry ingredients.",
    decisions: [
      "Every hyperparameter is tuned on train → validation only; final models are refit on train + validation and scored once on the held-out test split.",
      "Only transparent algorithms, so every prediction can be explained.",
      "Built models are cached per dataset, so the demo loads in about a second.",
    ],
    validation:
      "Scored on RMSE, MAE, P@5, P@10, R@10 and NDCG@10. Recommending and explaining a full top 10 takes 8 ms per user on MovieLens and 11 ms on Food.com, well under the 1 s target.",
  },
  {
    id: "pdc",
    project: "Parallel Image Processing Studio",
    status: "built",
    category: "Systems",
    name: "PARALLEL STUDIO",
    subtitle: "Measuring parallel speedup honestly.",
    scope: "Parallel computing / Desktop app",
    preview: 6,
    caption: "C++17 + OPENMP",
    problem:
      "\"Parallel is faster\" is easy to claim. Showing by how much, for which filters, and why some don't speed up at all takes careful measurement.",
    approach:
      "Eight filters (Sobel, Gaussian, sharpen, grayscale, negative, median, Canny, emboss) in a C++17 engine called from a Tkinter GUI through ctypes. Benchmarks sweep threads, image sizes and OpenMP schedules, fit Amdahl's law, and export PDF reports. Team project with Kabir Raj and Sabihuddin.",
    decisions: [
      "Sequential and parallel paths share the same per-row code, so output is bit-identical for every thread count and schedule.",
      "ctypes releases the GIL, and jobs run on a worker thread, so the GUI never freezes.",
      "Timing happens inside C++ with steady_clock, so Python overhead isn't counted.",
    ],
    validation:
      "On a 4-core i7, compute-heavy filters reach 3.2–4.9× at 8 threads. The memory-bound negative filter doesn't speed up at all, and the report says so.",
  },
];

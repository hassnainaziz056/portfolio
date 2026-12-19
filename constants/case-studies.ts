export type ProjectFilter =
  | "All work"
  | "AI"
  | "Systems";
export const PROJECT_FILTERS: ProjectFilter[] = [
  "All work",
  "AI",
  "Systems",
];

export interface CaseStudy {
  id: string;
  /** Title of the matching entry in PROJECTS (constants/data.ts). */
  project: string;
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
    category: "AI",
    name: "SEHATAI",
    subtitle: "Answers grounded in retrieval, with safety checks before the model runs.",
    scope: "Applied AI / AI internship, Verge Systems",
    preview: 3,
    caption: "RAG + SAFETY LAYERS",
    problem:
      "Ask a 0.5B-parameter model about symptoms and it will guess, soften urgent advice or drift off topic. For a patient far from a doctor, a confident wrong answer is worse than none.",
    approach:
      "Every chat message runs through a fixed pipeline: emergency detector, scope guard, ChromaDB retrieval over 13 curated documents (multilingual MiniLM embeddings), the patient's saved history, and only then Qwen2.5-0.5B-Instruct. Accounts, patient history and chat share one SQLite database behind FastAPI, with bcrypt passwords and JWT sessions. Built during my internship at Verge Systems, where I worked on the backend and the AI integration.",
    decisions: [
      "The emergency check runs first and returns a fixed template, so the model can't reword or drop the 1122 number.",
      "Scope is enforced three times: in the system prompt, by a word-boundary keyword gate (\"ache\" doesn't match \"cache\"), and by a distance cutoff on retrieved passages. Past the cutoff it declines instead of answering without a source.",
      "Vague messages such as \"I am sick\" get a follow-up question, not a guessed diagnosis.",
    ],
    validation:
      "An evaluation runner asks a fixed question set with and without retrieval and saves both answers side by side for scoring by hand. It produces transcripts, not an accuracy figure, so none is claimed here. Auth and API smoke tests run the real app in-process.",
  },
  {
    id: "memos",
    project: "MEM-OS",
    category: "Systems",
    name: "MEM-OS",
    subtitle: "Persistent project memory for AI coding assistants, served over MCP.",
    scope: "Developer tooling / Final-year project, team of three",
    preview: 4,
    caption: "MCP SERVER + CLI",
    problem:
      "Developers on free AI allowances switch assistants mid-task when one runs out. The next one starts cold: it doesn't know what was decided, what already failed or what is left, and pasting that in by hand loses the parts that matter.",
    approach:
      "Each project gets its own SQLite database in .memos/. Assistants connect to a local MCP server (10 tools, 1 prompt) to save typed memories (decisions, requirements, errors, tasks) and call build_handoff for a ranked brief within a 1,500-token budget. memos init writes the config and rules for Claude Code, Cursor, Copilot, Antigravity, Kilo Code and OpenCode; memos watch records file changes, commits and branches. Retrieval uses local all-MiniLM-L6-v2 embeddings, with keyword ranking as a fallback. I built the MCP server, REST API, shared write path, secret filter, handoff builder, assistant integrations and Obsidian export; Hammad built storage and retrieval, and Ali the observer, timeline, dashboard and evaluation.",
    decisions: [
      "MCP and REST share one write path (service.py), so neither can skip validation or the secret filter.",
      "Memories are superseded rather than edited, so a decision's history stays readable. Guesses are saved as needs_review and shown in their own section of the brief.",
      "Everything stays on the machine. The REST API binds to 127.0.0.1 only, because it has no login.",
      "Re-running init is safe: it rewrites only its own block in CLAUDE.md and AGENTS.md and keeps other MCP servers in the config files.",
    ],
    validation:
      "On a seeded test project, briefs always fit the 1,500-token budget and are 45–72% smaller than the first version. For three reworded tasks, embeddings found 100% on-topic decisions where keywords found 50%, 0% and 100%, but they did worse on \"database migration script\" (70% against 86%). The secret filter caught 40/40 test secrets with no false positives, on a test set written alongside it. Not done yet: a blind test set for the secret filter, and a fix for that \"script\" false match.",
  },
  {
    id: "recommender",
    project: "Explainable Hybrid Recommender",
    category: "AI",
    name: "HYBRID REC",
    subtitle: "Two classic recommenders, mixed per user, with a reason for every suggestion.",
    scope: "Recommender systems / Course project, team",
    preview: 5,
    caption: "FOOD.COM + MOVIELENS",
    problem:
      "Collaborative filtering needs ratings, so it is weakest for users who have only a few. And a score from a black box can't tell anyone why an item was suggested.",
    approach:
      "Mean and popularity baselines, user- and item-based k-NN collaborative filtering, and TF-IDF content matching, mixed with a per-user weight α = n / (n + k₀) that leans on content for light users and on collaborative filtering for heavy ones. A Streamlit app shows a user's history, recommendations with reasons and five models side by side, with recipe filters for diet, prep time, calories and pantry ingredients. Built as a team.",
    decisions: [
      "Only transparent algorithms, so every prediction can be turned into a plain-English sentence.",
      "All tuning used the train and validation splits. Final models were refit on both and scored once on the held-out test split.",
      "Built models are cached per dataset, so the demo loads in about a second.",
    ],
    validation:
      "On MovieLens the adaptive hybrid had the lowest test RMSE, 0.977 against 1.212 for the global mean. For top-10 ranking, plain popularity beat every personalised model on both datasets (NDCG@10 of 0.089 on MovieLens). The adaptive weight didn't help new users as expected: in a simulated cold start, a fixed 50/50 blend did better. A top 10 with explanations takes about 8 ms per user on MovieLens and 11 ms on Food.com.",
  },
  {
    id: "pdc",
    project: "Parallel Image Processing Studio",
    category: "Systems",
    name: "PARALLEL STUDIO",
    subtitle: "How much faster OpenMP makes each filter, and why one gets slower.",
    scope: "Parallel computing / Course project, team of three",
    preview: 6,
    caption: "C++17 + OPENMP",
    problem:
      "\"Parallel is faster\" is easy to say. How much faster, for which filters, and why some don't speed up at all takes careful measurement.",
    approach:
      "Eight filters (Sobel, Gaussian blur, sharpen, grayscale, negative, median, Canny, emboss) in a C++17 engine, called from a Tkinter app through ctypes. Benchmarks sweep thread counts, image sizes and OpenMP schedules, take medians after warm-up runs, fit Amdahl's law and export a PDF report. Built with Kabir Raj and Sabihuddin.",
    decisions: [
      "Sequential and parallel paths share the same per-row code, so output is bit-identical for every thread count and schedule, and each run checks it.",
      "ctypes releases the GIL during each C call and jobs run on a worker thread, so the interface never freezes.",
      "Timing uses steady_clock inside C++, so Python overhead isn't counted.",
    ],
    validation:
      "On an i7-1185G7 (4 cores, 8 threads) with 2000×2000 images, median of 7 runs at 8 threads: median filter 4.90×, Canny 3.80×, Gaussian 7×7 3.59×. The negative filter got slower (0.90×): it does almost no arithmetic per pixel, so memory bandwidth is the limit. The report says so rather than leaving it out.",
  },
];

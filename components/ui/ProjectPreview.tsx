"use client";
import {
  ArrowUp,
  HeartPulse,
  Siren,
  BookOpen,
  Star,
} from "lucide-react";
export function ProjectPreview({ index }: { index: number }) {
  if (index === 3)
    return (
      <div className="mock-app mock-sehat" aria-hidden="true">
        <aside>
          <HeartPulse size={22} />
          <span>Dashboard</span>
          <span className="is-active">Chat</span>
          <span>Medicines</span>
          <span>History</span>
          <span>Profile</span>
          <small className="mt-auto">PATIENT PROFILE</small>
        </aside>
        <div className="sehat-main">
          <span className="mock-label">SEHATAI / YOUR HEALTH ASSISTANT</span>
          <div className="sehat-bubble is-user">
            I feel tired and thirsty all the time.
          </div>
          <div className="sehat-bubble">
            Constant thirst and tiredness can be signs of high blood sugar.
            Have you also noticed frequent urination?
            <span className="sehat-source">
              <BookOpen size={10} /> diabetes.txt · matched
            </span>
          </div>
          <div className="sehat-alert">
            <Siren size={13} />
            <span>
              Chest pain or trouble breathing? <b>Call 1122 now.</b>
            </span>
          </div>
          <div className="mock-input">
            Describe how you feel…
            <ArrowUp size={18} />
          </div>
        </div>
      </div>
    );
  if (index === 4)
    return (
      <div className="mock-app mock-memos" aria-hidden="true">
        <div className="memos-term">
          <div className="memos-dots">
            <i />
            <i />
            <i />
            <span>memos — my-project</span>
          </div>
          <code>
            <b>$</b> memos init
          </code>
          <code className="ok">✓ CLAUDE.md · AGENTS.md</code>
          <code className="ok">✓ .cursor/mcp.json · .vscode/mcp.json</code>
          <code className="ok">✓ .kilo/kilo.json · opencode.json</code>
          <code>
            <b>$</b> memos watch
          </code>
          <code className="dim">recording files, commits, branches…</code>
        </div>
        <div className="memos-handoff">
          <span className="mock-label">BUILD_HANDOFF → CURSOR</span>
          <div className="memos-item">
            <em>DECISION</em>
            Use JWT for auth
            <small>saved by claude-code</small>
          </div>
          <div className="memos-item">
            <em className="fail">FAILED</em>
            Session cookies broke the mobile client
          </div>
          <div className="memos-item">
            <em className="task">TASK</em>
            Finish the login endpoint
          </div>
        </div>
      </div>
    );
  if (index === 5)
    return (
      <div className="mock-app mock-rec" aria-hidden="true">
        <div className="rec-main">
          <div className="rec-head">
            <span className="mock-label">TOP 3 FOR USER 2046 · ADAPTIVE HYBRID</span>
            <div className="rec-alpha">
              <span>CF 72%</span>
              <i>
                <b style={{ width: "72%" }} />
              </i>
              <span>CONTENT 28%</span>
            </div>
          </div>
          {[
            ["Lemon herb chicken", "4.6", "Similar users rated it highly"],
            ["Garlic butter salmon", "4.4", "Shares 6 ingredients you like"],
            ["Spiced lentil soup", "4.3", "Vegetarian · 35 min · 310 kcal"],
          ].map(([name, score, why], i) => (
            <div className="rec-row" key={name}>
              <span className="rec-rank">0{i + 1}</span>
              <div>
                <b>{name}</b>
                <small>Because: {why}</small>
              </div>
              <span className="rec-score">
                <Star size={10} /> {score}
              </span>
            </div>
          ))}
        </div>
      </div>
    );
  if (index === 6)
    return (
      <div className="mock-app mock-pdc" aria-hidden="true">
        <div className="pdc-main">
          <span className="mock-label">THREAD SCALING · MEDIAN 3×3 · 2000²</span>
          <div className="pdc-figure">
            <div className="pdc-big">
              <strong>
                4.90<span>×</span>
              </strong>
              <small>at 8 threads · 61% efficiency</small>
            </div>
            <div className="pdc-bars">
              {[
                ["1", 1],
                ["2", 1.92],
                ["4", 3.25],
                ["6", 4.22],
                ["8", 4.9],
              ].map(([threads, speed]) => (
                <div key={threads}>
                  <i style={{ height: `${(Number(speed) / 5) * 100}%` }} />
                  <span>{threads}T</span>
                </div>
              ))}
            </div>
          </div>
          <div className="pdc-stats">
            <span>
              Sequential <b>567.1 ms</b>
            </span>
            <span>
              Amdahl P <b>0.920</b>
            </span>
            <span>
              Output <b>bit-identical</b>
            </span>
          </div>
        </div>
      </div>
    );
  return null;
}

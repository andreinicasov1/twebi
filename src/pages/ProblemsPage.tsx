import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import type { Difficulty, Problem } from "../types";
import { useProblemsStore } from "../state/problemsStore";

export default function ProblemsPage() {
  const { problems } = useProblemsStore();
  const [q, setQ] = useState("");
  const [diff, setDiff] = useState<Difficulty | "all">("all");
  const [tag, setTag] = useState("all");

  const tags = useMemo(() => {
    const s = new Set<string>();
    problems.forEach(p => p.tags.forEach(t => s.add(t)));
    return ["all", ...Array.from(s).sort()];
  }, [problems]);

  const filtered = useMemo(() => {
    const s = q.trim().toLowerCase();
    return problems.filter(p => {
      const okDiff = diff === "all" || p.difficulty === diff;
      const okTag = tag === "all" || p.tags.includes(tag);
      const okQ = !s || (p.title + " " + p.tags.join(" ") + " " + p.statement).toLowerCase().includes(s);
      return okDiff && okTag && okQ;
    });
  }, [problems, q, diff, tag]);

  return (
    <div className="page">
      <div className="pageHead">
        <div>
          <h1>Problems</h1>
          <div className="muted">Căutare + filtre (difficulty/tags)</div>
        </div>
        <div className="row">
          <select value={diff} onChange={(e)=>setDiff(e.target.value as any)}>
            <option value="all">all</option>
            <option value="easy">easy</option>
            <option value="medium">medium</option>
            <option value="hard">hard</option>
          </select>
          <select value={tag} onChange={(e)=>setTag(e.target.value)}>
            {tags.map(t => <option key={t} value={t}>{t}</option>)}
          </select>
          <input className="input" placeholder="Search..." value={q} onChange={(e)=>setQ(e.target.value)} />
        </div>
      </div>

      <div className="card">
        <div className="list">
          {filtered.map((p) => (
            <ProblemRow key={p.id} p={p} />
          ))}
          {!filtered.length && <div className="muted">No results.</div>}
        </div>
      </div>
    </div>
  );
}

function ProblemRow({ p }: { p: Problem }) {
  return (
    <Link to={`/problems/${p.id}`} className="miniRow" style={{ textDecoration: "none" }}>
      <div>
        <strong>{p.title}</strong>
        <div className="muted small">{p.id} • {p.tags.join(", ")}</div>
      </div>
      <span className={"status " + p.difficulty}>{p.difficulty}</span>
    </Link>
  );
}

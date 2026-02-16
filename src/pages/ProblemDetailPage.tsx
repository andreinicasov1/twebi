import { useMemo, useState } from "react";
import { useParams } from "react-router-dom";
import { useProblemsStore } from "../state/problemsStore";
import { useToasts } from "../components/ui/Toast";
import type { Verdict } from "../types";

export default function ProblemDetailPage() {
  const { id } = useParams();
  const { problems, addSubmission } = useProblemsStore();
  const { push } = useToasts();

  const p = useMemo(() => problems.find(x => x.id === id), [problems, id]);

  const [lang, setLang] = useState<"ts"|"js"|"py"|"cpp">("ts");
  const [code, setCode] = useState("// write your solution here...");
  const [output, setOutput] = useState<string>("Output will appear here…");

  function runMock() {
    setOutput("Running tests… (mock)");
    setTimeout(() => {
      setOutput("✓ Sample test passed (mock)\nRuntime: 42ms");
      push({ title: "Run completed", message: "Sample passed (mock)." });
    }, 450);
  }

  function submitMock() {
    setOutput("Submitting… (mock)");
    setTimeout(() => {
      const verdicts: Verdict[] = ["AC","WA","TLE","RE"];
      const v = verdicts[Math.floor(Math.random()*verdicts.length)];
      const rt = Math.floor(30 + Math.random()*420);
      setOutput(`Verdict: ${v} (mock)\nRuntime: ${rt}ms`);
      addSubmission(p!.id, lang, v, rt);
      push({ title: "Submitted", message: `Verdict: ${v} (mock)` });
    }, 520);
  }

  if (!p) return <div className="page"><div className="card">Problem not found.</div></div>;

  return (
    <div className="page">
      <div className="pageHead">
        <div>
          <h1>{p.title}</h1>
          <div className="muted">{p.id} • {p.difficulty} • {p.tags.join(", ")}</div>
        </div>
      </div>

      <div className="card">
        <h2>Statement</h2>
        <p className="muted">{p.statement}</p>
        <h2>Constraints</h2>
        <p className="muted">{p.constraints}</p>
        <h2>Sample</h2>
        <div className="grid2">
          <div>
            <div className="muted small">Input</div>
            <pre className="pre">{p.sampleInput}</pre>
          </div>
          <div>
            <div className="muted small">Output</div>
            <pre className="pre">{p.sampleOutput}</pre>
          </div>
        </div>
      </div>

      <div className="card" style={{ marginTop: 14 }}>
        <div className="cardHead">
          <h2>Code</h2>
          <div className="row">
            <select value={lang} onChange={(e)=>setLang(e.target.value as any)}>
              <option value="ts">TypeScript</option>
              <option value="js">JavaScript</option>
              <option value="py">Python</option>
              <option value="cpp">C++</option>
            </select>
            <button className="btn ghost" onClick={() => { navigator.clipboard.writeText(code); push({ title:"Copied", message:"Code copied." }); }}>Copy</button>
            <button className="btn ghost" onClick={runMock}>Run</button>
            <button className="btn primary" onClick={submitMock}>Submit</button>
          </div>
        </div>

        <textarea className="codeArea" value={code} onChange={(e)=>setCode(e.target.value)} />
        <div className="muted small" style={{ marginTop: 10 }}>Output</div>
        <pre className="pre">{output}</pre>
      </div>
    </div>
  );
}

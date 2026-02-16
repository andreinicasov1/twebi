import { useMemo, useState } from "react";
import type { Difficulty, Problem } from "../types";
import Table from "../components/ui/Table";
import Modal from "../components/ui/Modal";
import { useToasts } from "../components/ui/Toast";
import { useProblemsStore } from "../state/problemsStore";

type Form = {
  title: string;
  difficulty: Difficulty;
  tags: string;
  statement: string;
  constraints: string;
  sampleInput: string;
  sampleOutput: string;
};

type Errors = Partial<Record<keyof Form, string>>;

function validate(v: Form): Errors {
  const e: Errors = {};
  if (!v.title.trim()) e.title = "Title required.";
  if (!v.statement.trim()) e.statement = "Statement required.";
  if (!v.tags.trim()) e.tags = "Add at least 1 tag.";
  return e;
}

const empty: Form = {
  title: "",
  difficulty: "easy",
  tags: "",
  statement: "",
  constraints: "",
  sampleInput: "",
  sampleOutput: ""
};

export default function AdminProblemsPage() {
  const { push } = useToasts();
  const { problems, addProblem, updateProblem } = useProblemsStore();

  const [q, setQ] = useState("");
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<Problem | null>(null);
  const [form, setForm] = useState<Form>(empty);
  const [errors, setErrors] = useState<Errors>({});

  const filtered = useMemo(() => {
    const s = q.trim().toLowerCase();
    if (!s) return problems;
    return problems.filter(p => (p.title + " " + p.tags.join(" ") + " " + p.id).toLowerCase().includes(s));
  }, [problems, q]);

  function startNew() {
    setEditing(null);
    setForm(empty);
    setErrors({});
    setOpen(true);
  }

  function startEdit(p: Problem) {
    setEditing(p);
    setForm({
      title: p.title,
      difficulty: p.difficulty,
      tags: p.tags.join(", "),
      statement: p.statement,
      constraints: p.constraints,
      sampleInput: p.sampleInput,
      sampleOutput: p.sampleOutput
    });
    setErrors({});
    setOpen(true);
  }

  function save() {
    const e = validate(form);
    setErrors(e);
    if (Object.keys(e).length) return;

    const payload = {
      title: form.title.trim(),
      difficulty: form.difficulty,
      tags: form.tags.split(",").map(t=>t.trim()).filter(Boolean),
      statement: form.statement.trim(),
      constraints: form.constraints.trim(),
      sampleInput: form.sampleInput.trim(),
      sampleOutput: form.sampleOutput.trim()
    };

    if (!editing) {
      addProblem(payload);
      push({ title: "Added", message: "Problem added (saved in localStorage)." });
    } else {
      updateProblem(editing.id, payload);
      push({ title: "Saved", message: "Problem updated (saved in localStorage)." });
    }
    setOpen(false);
  }

  return (
    <div className="page">
      <div className="pageHead">
        <div>
          <h1>Admin: Problems</h1>
          <div className="muted">Add/Edit problems (mock) + validare form + persistență localStorage</div>
        </div>
        <div className="row">
          <input className="input" placeholder="Search problems..." value={q} onChange={(e)=>setQ(e.target.value)} />
          <button className="btn primary" onClick={startNew}>Add problem</button>
        </div>
      </div>

      <div className="card">
        <Table<Problem>
          grid="1.3fr .7fr 1.2fr .9fr .6fr"
          columns={[
            { key: "title", header: "Title" },
            { key: "difficulty", header: "Difficulty", render: (p)=><span className={"status "+p.difficulty}>{p.difficulty}</span> },
            { key: "tags", header: "Tags", render: (p)=><span className="chips">{p.tags.map(t=><span key={t} className="chipTag">{t}</span>)}</span> },
            { key: "createdAt", header: "Created" },
            { key: "actions", header: "", render: (p)=><button className="btn small ghost" onClick={()=>startEdit(p)}>Edit</button> }
          ]}
          rows={filtered}
        />
      </div>

      <Modal open={open} title={editing ? "Edit problem" : "Add problem"} onClose={() => setOpen(false)}>
        <div className="form">
          <label className="field">
            <span className="label">Title</span>
            <input value={form.title} onChange={(e)=>setForm(p=>({ ...p, title:e.target.value }))} />
            {errors.title && <span className="err">{errors.title}</span>}
          </label>

          <div className="row">
            <label className="field" style={{ flex: 1 }}>
              <span className="label">Difficulty</span>
              <select value={form.difficulty} onChange={(e)=>setForm(p=>({ ...p, difficulty: e.target.value as Difficulty }))}>
                <option value="easy">easy</option>
                <option value="medium">medium</option>
                <option value="hard">hard</option>
              </select>
            </label>

            <label className="field" style={{ flex: 2 }}>
              <span className="label">Tags (comma separated)</span>
              <input value={form.tags} onChange={(e)=>setForm(p=>({ ...p, tags:e.target.value }))} placeholder="dp, graphs, strings" />
              {errors.tags && <span className="err">{errors.tags}</span>}
            </label>
          </div>

          <label className="field">
            <span className="label">Statement</span>
            <textarea className="codeArea" style={{ height: 120 }} value={form.statement} onChange={(e)=>setForm(p=>({ ...p, statement:e.target.value }))} />
            {errors.statement && <span className="err">{errors.statement}</span>}
          </label>

          <label className="field">
            <span className="label">Constraints</span>
            <textarea className="codeArea" style={{ height: 80 }} value={form.constraints} onChange={(e)=>setForm(p=>({ ...p, constraints:e.target.value }))} />
          </label>

          <div className="grid2">
            <label className="field">
              <span className="label">Sample Input</span>
              <textarea className="codeArea" style={{ height: 90 }} value={form.sampleInput} onChange={(e)=>setForm(p=>({ ...p, sampleInput:e.target.value }))} />
            </label>
            <label className="field">
              <span className="label">Sample Output</span>
              <textarea className="codeArea" style={{ height: 90 }} value={form.sampleOutput} onChange={(e)=>setForm(p=>({ ...p, sampleOutput:e.target.value }))} />
            </label>
          </div>

          <div className="row" style={{ justifyContent: "flex-end", marginTop: 10 }}>
            <button className="btn ghost" onClick={() => setOpen(false)}>Cancel</button>
            <button className="btn primary" onClick={save}>Save</button>
          </div>
        </div>
      </Modal>
    </div>
  );
}

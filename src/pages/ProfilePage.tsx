import { useMemo, useState } from "react";
import { useAuth } from "../state/auth";
import { useProblemsStore } from "../state/problemsStore";

type Tab = "overview" | "history";

export default function ProfilePage() {
  const { user } = useAuth();
  const { submissions } = useProblemsStore();
  const [tab, setTab] = useState<Tab>("overview");

  const mine = useMemo(() => submissions.filter(s => s.userId === user?.id), [submissions, user]);
  const solved = useMemo(() => new Set(mine.filter(s => s.verdict === "AC").map(s => s.problemId)).size, [mine]);

  return (
    <div className="page">
      <div className="pageHead">
        <div>
          <h1>Profile</h1>
          <div className="muted">Tabs + stats (mock)</div>
        </div>
      </div>

      <div className="card">
        <div className="profileHero">
          <div className="avatarXL">{user?.name?.slice(0,1).toUpperCase()}</div>
          <div className="profileMeta">
            <div className="h2">{user?.name}</div>
            <div className="muted">{user?.email} • role: <strong>{user?.role}</strong></div>
          </div>
        </div>

        <div className="tabs">
          <button className={"tab " + (tab==="overview"?"active":"")} onClick={()=>setTab("overview")}>Overview</button>
          <button className={"tab " + (tab==="history"?"active":"")} onClick={()=>setTab("history")}>History</button>
        </div>

        {tab === "overview" ? (
          <div className="stack">
            <div><span className="muted">Created:</span> {user?.createdAt}</div>
            <div><span className="muted">Submissions:</span> {mine.length}</div>
            <div><span className="muted">Solved (AC):</span> {solved}</div>
            <div className="callout">Profilul simulează stats + tabs. Backend-ul va salva progresul real.</div>
          </div>
        ) : (
          <div className="stack">
            {mine.length ? mine.map(s => (
              <div key={s.id} className="miniRow">
                <div><strong>{s.problemId}</strong></div>
                <div className="muted">{s.verdict}</div>
                <div className="muted">{s.language}</div>
              </div>
            )) : <div className="muted">No submissions.</div>}
          </div>
        )}
      </div>
    </div>
  );
}

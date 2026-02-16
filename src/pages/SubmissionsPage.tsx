import { useMemo, useState } from "react";
import Table from "../components/ui/Table";
import { useAuth } from "../state/auth";
import { useProblemsStore } from "../state/problemsStore";
import type { Verdict } from "../types";

export default function SubmissionsPage() {
  const { user } = useAuth();
  const { submissions } = useProblemsStore();
  const [verdict, setVerdict] = useState<Verdict | "all">("all");

  const rows = useMemo(() => {
    const mine = submissions.filter(s => s.userId === user?.id);
    return mine.filter(s => verdict === "all" || s.verdict === verdict);
  }, [submissions, user, verdict]);

  return (
    <div className="page">
      <div className="pageHead">
        <div>
          <h1>Submissions</h1>
          <div className="muted">Istoric pentru userul curent (mock)</div>
        </div>
        <div className="row">
          <select value={verdict} onChange={(e)=>setVerdict(e.target.value as any)}>
            <option value="all">all</option>
            <option value="AC">AC</option>
            <option value="WA">WA</option>
            <option value="TLE">TLE</option>
            <option value="RE">RE</option>
          </select>
        </div>
      </div>

      <div className="card">
        <Table
          grid="1.0fr .7fr .7fr .8fr 1.2fr"
          columns={[
            { key: "problemId", header: "Problem" },
            { key: "language", header: "Lang" },
            { key: "verdict", header: "Verdict" },
            { key: "runtimeMs", header: "ms" },
            { key: "createdAt", header: "Time" }
          ]}
          rows={rows}
        />
      </div>
    </div>
  );
}

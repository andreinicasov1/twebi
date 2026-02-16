import { useMemo } from "react";
import { useAuth } from "../state/auth";
import { useProblemsStore } from "../state/problemsStore";
import Table from "../components/ui/Table";

export default function DashboardPage() {
  const { user } = useAuth();
  const { problems, submissions } = useProblemsStore();

  const stats = useMemo(() => {
    const total = problems.length;
    const mySubs = submissions.filter(s => s.userId === user?.id);
    const solvedSet = new Set(mySubs.filter(s => s.verdict === "AC").map(s => s.problemId));
    return {
      totalProblems: total,
      mySubmissions: mySubs.length,
      solved: solvedSet.size,
      last: mySubs.slice(0, 5)
    };
  }, [problems, submissions, user]);

  return (
    <div className="page">
      <div className="pageHead">
        <div>
          <h1>Dashboard</h1>
          <div className="muted">Overview pentru platforma de exerciții (mock)</div>
        </div>
      </div>

      <div className="grid3">
        <div className="card"><div className="muted small">Total problems</div><div className="kpi">{stats.totalProblems}</div></div>
        <div className="card"><div className="muted small">My submissions</div><div className="kpi">{stats.mySubmissions}</div></div>
        <div className="card"><div className="muted small">Solved (AC)</div><div className="kpi">{stats.solved}</div></div>
      </div>

      <div className="card" style={{ marginTop: 14 }}>
        <div className="cardHead">
          <h2>Recent submissions</h2>
          <span className="muted small">Top 5 (mock)</span>
        </div>
        <Table
          grid="1.1fr .8fr .8fr 1.2fr"
          columns={[
            { key: "problemId", header: "Problem" },
            { key: "language", header: "Lang" },
            { key: "verdict", header: "Verdict" },
            { key: "createdAt", header: "Time" }
          ]}
          rows={stats.last}
        />
      </div>
    </div>
  );
}

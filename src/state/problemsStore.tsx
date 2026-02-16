import React, { createContext, useContext, useEffect, useMemo, useState } from "react";
import type { Problem, Submission, Verdict } from "../types";
import { initialProblems, initialSubmissions } from "../mock/mockData";
import { useAuth } from "./auth";

type Store = {
  problems: Problem[];
  submissions: Submission[];
  addProblem: (p: Omit<Problem, "id" | "createdAt">) => void;
  updateProblem: (id: string, patch: Partial<Omit<Problem, "id" | "createdAt">>) => void;
  addSubmission: (problemId: string, language: Submission["language"], verdict: Verdict, runtimeMs: number) => void;
};

const Ctx = createContext<Store | null>(null);

const LS_PROBLEMS = "ca_problems";
const LS_SUBS = "ca_submissions";

function load<T>(key: string, fallback: T): T {
  const raw = localStorage.getItem(key);
  if (!raw) return fallback;
  try { return JSON.parse(raw) as T; } catch { return fallback; }
}

export function ProblemsProvider({ children }: { children: React.ReactNode }) {
  const { user } = useAuth();

  const [problems, setProblems] = useState<Problem[]>(() => load(LS_PROBLEMS, initialProblems));
  const [submissions, setSubmissions] = useState<Submission[]>(() => load(LS_SUBS, initialSubmissions));

  useEffect(() => { localStorage.setItem(LS_PROBLEMS, JSON.stringify(problems)); }, [problems]);
  useEffect(() => { localStorage.setItem(LS_SUBS, JSON.stringify(submissions)); }, [submissions]);

  const api = useMemo<Store>(() => ({
    problems,
    submissions,
    addProblem(p) {
      const id = "p" + String(Math.floor(Math.random() * 9000) + 1000);
      const createdAt = new Date().toISOString();
      setProblems(prev => [{ id, createdAt, ...p }, ...prev]);
    },
    updateProblem(id, patch) {
      setProblems(prev => prev.map(x => x.id === id ? { ...x, ...patch } : x));
    },
    addSubmission(problemId, language, verdict, runtimeMs) {
      if (!user) return;
      const s: Submission = {
        id: "s" + crypto.randomUUID().slice(0, 6),
        userId: user.id,
        problemId,
        language,
        verdict,
        runtimeMs,
        createdAt: new Date().toISOString()
      };
      setSubmissions(prev => [s, ...prev].slice(0, 50));
    }
  }), [problems, submissions, user]);

  return <Ctx.Provider value={api}>{children}</Ctx.Provider>;
}

export function useProblemsStore() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useProblemsStore must be used within ProblemsProvider");
  return ctx;
}

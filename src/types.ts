export type Role = "admin" | "user";

export interface User {
  id: string;
  email: string;
  name: string;
  role: Role;
  createdAt: string;
}

export type Difficulty = "easy" | "medium" | "hard";
export type Verdict = "AC" | "WA" | "TLE" | "RE";

export interface Problem {
  id: string;
  title: string;
  difficulty: Difficulty;
  tags: string[];
  statement: string;
  constraints: string;
  sampleInput: string;
  sampleOutput: string;
  createdAt: string;
}

export interface Submission {
  id: string;
  userId: string;
  problemId: string;
  language: "ts" | "js" | "py" | "cpp";
  verdict: Verdict;
  runtimeMs: number;
  createdAt: string;
}

import type { Problem, Submission, User } from "../types";

const now = new Date();
const iso = (d: Date) => d.toISOString();

export const users: User[] = [
  { id: "u_admin", email: "admin@codearena.dev", name: "Admin One", role: "admin", createdAt: iso(new Date(now.getTime() - 864e5 * 120)) },
  { id: "u_user", email: "user@codearena.dev", name: "User One", role: "user", createdAt: iso(new Date(now.getTime() - 864e5 * 30)) },
  { id: "u_02", email: "mihai@codearena.dev", name: "Mihai", role: "user", createdAt: iso(new Date(now.getTime() - 864e5 * 70)) },
  { id: "u_03", email: "elena@codearena.dev", name: "Elena", role: "user", createdAt: iso(new Date(now.getTime() - 864e5 * 90)) }
];

export const initialProblems: Problem[] = [
  {
    id: "p001",
    title: "Neon Two Sum",
    difficulty: "easy",
    tags: ["arrays", "hashing"],
    statement: "Given an array of integers nums and an integer target, return indices of the two numbers such that they add up to target.",
    constraints: "2 ≤ nums.length ≤ 1e5; -1e9 ≤ nums[i] ≤ 1e9",
    sampleInput: "nums = [2,7,11,15], target = 9",
    sampleOutput: "[0,1]",
    createdAt: iso(new Date(now.getTime() - 864e5 * 14))
  },
  {
    id: "p002",
    title: "Binary Search Portal",
    difficulty: "easy",
    tags: ["binary-search"],
    statement: "Given a sorted array and a value x, find the index of x or return -1.",
    constraints: "1 ≤ n ≤ 2e5",
    sampleInput: "arr=[-3,0,7,11,20], x=11",
    sampleOutput: "3",
    createdAt: iso(new Date(now.getTime() - 864e5 * 11))
  },
  {
    id: "p003",
    title: "Prefix Sum Prism",
    difficulty: "medium",
    tags: ["prefix-sum", "math"],
    statement: "Answer Q range sum queries on an array efficiently.",
    constraints: "1 ≤ n,Q ≤ 2e5",
    sampleInput: "arr=[1,2,3,4,5], queries=[[1,3],[0,4]]",
    sampleOutput: "[9,15]",
    createdAt: iso(new Date(now.getTime() - 864e5 * 9))
  },
  {
    id: "p004",
    title: "Graph Paths (DAG)",
    difficulty: "medium",
    tags: ["graphs", "dp"],
    statement: "Count number of distinct paths from node 1 to node N in a DAG modulo 1e9+7.",
    constraints: "1 ≤ n,m ≤ 2e5",
    sampleInput: "n=4, edges=[[1,2],[1,3],[2,4],[3,4]]",
    sampleOutput: "2",
    createdAt: iso(new Date(now.getTime() - 864e5 * 8))
  },
  {
    id: "p005",
    title: "Greedy Scheduler",
    difficulty: "medium",
    tags: ["greedy", "sorting"],
    statement: "Given intervals, select maximum number of non-overlapping intervals.",
    constraints: "1 ≤ n ≤ 2e5",
    sampleInput: "intervals=[[1,2],[2,3],[3,4],[1,3]]",
    sampleOutput: "3",
    createdAt: iso(new Date(now.getTime() - 864e5 * 6))
  },
  {
    id: "p006",
    title: "String Cipher Window",
    difficulty: "hard",
    tags: ["strings", "two-pointers"],
    statement: "Find the minimum window substring containing all chars of t.",
    constraints: "1 ≤ |s|,|t| ≤ 2e5",
    sampleInput: "s=\"ADOBECODEBANC\", t=\"ABC\"",
    sampleOutput: "\"BANC\"",
    createdAt: iso(new Date(now.getTime() - 864e5 * 3))
  }
];

export const initialSubmissions: Submission[] = [
  { id: "s1001", userId: "u_user", problemId: "p001", language: "ts", verdict: "AC", runtimeMs: 32, createdAt: iso(new Date(now.getTime() - 36e5 * 6)) },
  { id: "s1002", userId: "u_user", problemId: "p003", language: "ts", verdict: "WA", runtimeMs: 45, createdAt: iso(new Date(now.getTime() - 36e5 * 11)) },
  { id: "s1003", userId: "u_02", problemId: "p004", language: "cpp", verdict: "TLE", runtimeMs: 512, createdAt: iso(new Date(now.getTime() - 36e5 * 19)) },
  { id: "s1004", userId: "u_03", problemId: "p002", language: "py", verdict: "AC", runtimeMs: 78, createdAt: iso(new Date(now.getTime() - 36e5 * 28)) }
];

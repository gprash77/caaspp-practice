"use client";

import { useSyncExternalStore, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { writingGenre } from "@/lib/grade4-writing";
import { listAvailableAssessments } from "@/lib/assessment-manifest";

const tests = [
  {
    id: "math-cat",
    subject: "math",
    type: "cat",
    label: "Mathematics — Computer Adaptive Test",
    description: "Multiple-choice, text-input, and multi-select questions covering all math claims.",
  },
  {
    id: "math-pt",
    subject: "math",
    type: "pt",
    label: "Mathematics — Performance Task",
    description: "Multi-step problems that require modeling, reasoning, and problem solving.",
  },
  {
    id: "ela-cat",
    subject: "ela",
    type: "cat",
    label: "ELA — Computer Adaptive Test",
    description: "Reading comprehension, vocabulary, and writing questions with passages.",
  },
  {
    id: "ela-pt",
    subject: "ela",
    type: "pt",
    label: "ELA — Performance Task Segment",
    description: "Read sources, answer research questions, and respond to a writing task.",
  },
];

// Keep server-rendered controls disabled until React attaches their handlers.
const subscribeToHydration = () => () => {};

export default function Home() {
  const router = useRouter();
  const ready = useSyncExternalStore(subscribeToHydration, () => true, () => false);
  const [grade, setGrade] = useState("4");
  const [practiceTest, setPracticeTest] = useState("1");
  const [level, setLevel] = useState("all");
  const availableTests = listAvailableAssessments(Number(grade)).filter(form =>
    grade !== "4" || level === "all" || form.difficulty === level
  );

  const handleStart = (subject: string, type: string) => {
    const sectionKey = `caaspp-latest:${grade}:${subject}:${type}:${practiceTest}`;
    const existingAttempt = window.sessionStorage.getItem(sectionKey);
    const attemptId = existingAttempt || window.crypto.randomUUID();
    window.sessionStorage.setItem(sectionKey, attemptId);
    router.push(`/test?grade=${grade}&subject=${subject}&type=${type}&test=${practiceTest}&attempt=${attemptId}`);
  };

  return (
    <div className="landing-container">
      <div className="landing-card">
        <div className="landing-header">
          <h1>CAASPP Practice Test</h1>
          <p>California Assessment of Student Performance and Progress</p>
        </div>
        <div className="landing-body">
          <nav aria-label="Learning areas" style={{ display: "flex", flexWrap: "wrap", gap: 10, marginBottom: 24 }}>
            <span aria-current="page" style={{ padding: "10px 16px", borderRadius: 6, background: "#00529b", color: "white", fontWeight: 600 }}>CAASPP Practice</span>
            <Link href="/studies" style={{ padding: "10px 16px", borderRadius: 6, background: "#e7f1e9", color: "#173d3b", fontWeight: 600, textDecoration: "none", border: "1px solid #abc4b5" }}>School Studies · Science & Social Studies →</Link>
            <Link href="/star" style={{ padding: "10px 16px", borderRadius: 6, background: "#e7eff9", color: "#143d62", fontWeight: 600, textDecoration: "none", border: "1px solid #a9bed5" }}>STAR Reading & Math →</Link>
            <Link href="/alignment" style={{ padding: "10px 16px", color: "#143d62", fontWeight: 600 }}>Sources & accuracy checks →</Link>
          </nav>
          <div style={{ display: "flex", flexWrap: "wrap", columnGap: 16 }}>
            <div className="select-group" style={{ flex: "1 1 230px" }}>
              <label htmlFor="grade">Select Grade</label>
              <select
                id="grade"
                disabled={!ready}
                value={grade}
                onChange={(e) => {
                  setGrade(e.target.value);
                  setLevel("all");
                  const firstAvailable = listAvailableAssessments(Number(e.target.value))[0];
                  setPracticeTest(String(firstAvailable?.testNumber ?? 1));
                }}
              >
                <option value="3">Grade 3</option>
                <option value="4">Grade 4</option>
                <option value="5" disabled>
                  Grade 5 (Coming Soon)
                </option>
              </select>
            </div>
            {grade === "4" && <div className="select-group" style={{ flex: "1 1 150px" }}>
              <label htmlFor="difficulty">Difficulty</label>
              <select id="difficulty" disabled={!ready} value={level} onChange={event => {
                const next = event.target.value;
                setLevel(next);
                const first = listAvailableAssessments(4).find(form => next === "all" || form.difficulty === next);
                setPracticeTest(String(first?.testNumber ?? 1));
              }}>
                <option value="all">All levels</option>
                <option value="easy">Easy</option>
                <option value="medium">Medium</option>
                <option value="hard">Hard</option>
              </select>
            </div>}
            <div className="select-group" style={{ flex: "1 1 230px" }}>
              <label htmlFor="practiceTest">Practice Test</label>
              <select
                id="practiceTest"
                disabled={!ready}
                value={practiceTest}
                onChange={(e) => setPracticeTest(e.target.value)}
              >
                {availableTests.map((assessment) => (
                  <option key={assessment.testNumber} value={String(assessment.testNumber)}>
                    Test {assessment.testNumber}
                    {assessment.grade === 4 && assessment.origin === "official-public-practice"
                      ? " (Official Baseline)"
                      : assessment.grade === 4 && assessment.origin === "original-companion"
                        ? ` (Original · ${assessment.difficulty[0].toUpperCase()}${assessment.difficulty.slice(1)})`
                        : assessment.testNumber === 1
                          ? " (Original)"
                          : ""}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {grade === "4" && (
            <p style={{ margin: "0 0 16px", color: "#274960", fontSize: 14 }}>
              <strong>{writingGenre(Number(practiceTest))} writing</strong> · {Number(practiceTest) === 1
                ? "Released practice questions with adapted controls and audio."
                : Number(practiceTest) <= 5
                  ? "Longer reading and listening than Test 1. Allow extra time."
                  : Number(practiceTest) <= 18
                    ? "Extra practice. Tests 6–18 repeat question patterns and some answers."
                    : "New problems and passages. Shorter writing sources than Test 1."}
              <br />Fixed practice sets. For variety, try 2 (easy), 4 or 19 (medium), then 5 or 20 (hard).
              {practiceTest === "1" && <> <a href="https://www.caaspp-elpac.org/resources/preparation/practice-and-training-tests/" style={{ textDecoration: "underline" }}>Try the official student interface</a></>}
            </p>
          )}

          <div style={{ marginBottom: 16 }}>
            <label style={{ display: "block", fontWeight: 600, marginBottom: 12, color: "#333", fontSize: 15 }}>
              Select a Test
            </label>
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {tests.map((t) => (
                <button
                  key={t.id}
                  disabled={!ready}
                  onClick={() => handleStart(t.subject, t.type)}
                  style={{
                    background: "white",
                    border: "2px solid #ccc",
                    borderRadius: 8,
                    padding: "14px 18px",
                    textAlign: "left",
                    cursor: "pointer",
                    transition: "border-color 0.15s, background 0.15s",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = "#00529b";
                    e.currentTarget.style.background = "#f0f6ff";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = "#ccc";
                    e.currentTarget.style.background = "white";
                  }}
                >
                  <div style={{ fontWeight: 600, fontSize: 15, color: "#00529b", marginBottom: 4 }}>
                    {t.label}
                  </div>
                  <div style={{ fontSize: 13, color: "#666", lineHeight: 1.4 }}>
                    {t.description}
                  </div>
                </button>
              ))}
            </div>
          </div>

          <div
            style={{
              background: "#f0f4f8",
              borderRadius: 6,
              padding: "16px 20px",
              marginBottom: 8,
              fontSize: 14,
              lineHeight: 1.6,
              color: "#444",
            }}
          >
            <strong>About this practice test:</strong>
            <ul style={{ margin: "8px 0 0", paddingLeft: 20 }}>
              <li>Questions similar to the real CAASPP test</li>
              <li>Interface matches the actual test format you will see at school</li>
              <li>After you finish, you will get a score report showing what you did well and what to practice more</li>
            </ul>
          </div>

          <Link
            href="/learn"
            style={{
              display: "block",
              marginTop: 16,
              padding: "16px 18px",
              border: "2px solid #176d50",
              borderRadius: 8,
              background: "#edf8f2",
              color: "#154735",
              textDecoration: "none",
            }}
          >
            <div style={{ fontWeight: 700, fontSize: 16, marginBottom: 4 }}>
              Grade 4 Learn
            </div>
            <div style={{ fontSize: 13, lineHeight: 1.4, color: "#315c4a" }}>
              Learn step by step with guided Math and ELA units, then build fluency in 31 standards-aligned lessons.
            </div>
          </Link>

          <Link
            href="/minemath"
            style={{
              display: "block",
              marginTop: 16,
              padding: "16px 18px",
              border: "2px solid #2e7d32",
              borderRadius: 8,
              background: "#eff8f1",
              color: "#173f20",
              textDecoration: "none",
            }}
          >
            <div style={{ fontWeight: 700, fontSize: 16, marginBottom: 4 }}>
              Play Minemath
            </div>
            <div style={{ fontSize: 13, lineHeight: 1.4, color: "#34513a" }}>
              Mine blocks by solving math problems, craft stronger tools, and reach the diamond chamber.
            </div>
          </Link>
        </div>
      </div>
    </div>
  );
}

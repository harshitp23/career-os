"use client";

import { useState } from "react";
import { analyzeResume } from "@/lib/ai/analyze";
import type { Analysis } from "@/lib/ai/schemas";

export default function Home() {
  const [resume, setResume] = useState("");
  const [job, setJob] = useState("");
  const [result, setResult] = useState<Analysis | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleAnalyze() {
    setLoading(true);
    setError("");
    setResult(null);
    try {
      const data = await analyzeResume(resume, job);
      setResult(data);
    } catch (e) {
      setError("Something went wrong. Check the terminal for details.");
      console.error(e);
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="mx-auto max-w-3xl p-8 space-y-6">
      <h1 className="text-2xl font-bold">Resume Analyzer</h1>

      <div className="space-y-2">
        <label className="font-medium">Paste your resume</label>
        <textarea
          className="w-full h-40 rounded border p-3"
          value={resume}
          onChange={(e) => setResume(e.target.value)}
        />
      </div>

      <div className="space-y-2">
        <label className="font-medium">Paste the job description</label>
        <textarea
          className="w-full h-40 rounded border p-3"
          value={job}
          onChange={(e) => setJob(e.target.value)}
        />
      </div>

      <button
        onClick={handleAnalyze}
        disabled={loading || !resume || !job}
        className="rounded bg-black px-4 py-2 text-white disabled:opacity-50"
      >
        {loading ? "Analyzing..." : "Analyze"}
      </button>

      {error && <p className="text-red-600">{error}</p>}

      {result && (
        <div className="space-y-4 rounded border p-4">
          <p className="text-xl font-bold">Match Score: {result.matchScore}/100</p>
          <p>{result.summary}</p>

          <div>
            <h2 className="font-semibold">Gaps</h2>
            <ul className="list-disc pl-5">
              {result.gaps.map((g, i) => (
                <li key={i}>
                  <strong>{g.skill}</strong> ({g.importance}) — {g.howToAddress}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="font-semibold">Missing Keywords</h2>
            <p>{result.missingKeywords.join(", ")}</p>
          </div>
        </div>
      )}
    </main>
  );
}
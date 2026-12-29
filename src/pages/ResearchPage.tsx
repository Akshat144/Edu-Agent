import { useState } from "react";
import ReactMarkdown from "react-markdown";
import { ArrowRight, Loader2, Sparkles } from "lucide-react";
import type { PageId } from "../types";

interface ResearchPageProps {
  onNavigate: (page: PageId) => void;
}

export function ResearchPage({ onNavigate }: ResearchPageProps) {
  const [topic, setTopic] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [studyGuide, setStudyGuide] = useState("");

  async function handleResearch(e: React.FormEvent) {
    e.preventDefault();
    if (!topic.trim()) return;

    setLoading(true);
    setError("");
    setStudyGuide("");

    try {
      const res = await fetch("/api/research", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ topic }),
      });
      const data = (await res.json()) as { studyGuide?: string; error?: string };
      if (!res.ok || data.error) {
        throw new Error(data.error || "Failed to generate study guide.");
      }
      setStudyGuide(data.studyGuide || "");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="mx-auto max-w-5xl px-5 py-10">
      <div className="mb-10 text-center">
        <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-accent/25 bg-accent/10 px-3 py-1 font-mono text-[11px] uppercase tracking-[0.16em] text-accent">
          <Sparkles className="h-3.5 w-3.5" /> Multi-Agent Learning Platform
        </div>
        <h1 className="text-3xl font-bold tracking-tight text-[#e8f4f6] sm:text-5xl">
          Prepare Smarter with <span className="text-accent">EduAgent</span>
        </h1>
        <p className="mx-auto mt-3 max-w-2xl text-sm text-[#8eb8c0] sm:text-base">
          Generate structured study guides, practice dynamically generated coding
          interviews, and simulate realistic HR sessions — powered by Gemini on
          Cloudflare Pages.
        </p>
      </div>

      <form onSubmit={handleResearch} className="edu-card mb-8 p-6">
        <label className="mb-2 block font-mono text-[11px] uppercase tracking-[0.16em] text-accent">
          Research Assistant
        </label>
        <div className="flex flex-col gap-3 sm:flex-row">
          <input
            type="text"
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            placeholder="e.g. Dynamic Programming, Transformer Architecture, ACID Transactions..."
            className="edu-input flex-1 px-4 py-3 text-sm placeholder:text-muted"
          />
          <button
            type="submit"
            disabled={loading || !topic.trim()}
            className="edu-btn flex items-center justify-center gap-2 px-6 py-3 text-sm"
          >
            {loading ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" /> Researching...
              </>
            ) : (
              <>
                Generate Guide <ArrowRight className="h-4 w-4" />
              </>
            )}
          </button>
        </div>
        {error && (
          <p className="mt-3 rounded-lg border border-red-500/30 bg-red-500/10 px-3 py-2 text-xs text-red-300">
            {error}
          </p>
        )}
      </form>

      {studyGuide && (
        <div className="edu-card edu-markdown mb-10 p-6 sm:p-8">
          <div className="mb-4 flex items-center justify-between border-b border-accent/15 pb-3">
            <span className="font-mono text-xs uppercase tracking-[0.16em] text-accent">
              Study Guide · {topic}
            </span>
          </div>
          <ReactMarkdown>{studyGuide}</ReactMarkdown>
        </div>
      )}

      <div className="grid gap-4 md:grid-cols-3">
        <button
          onClick={() => onNavigate("technical")}
          className="edu-card group p-6 text-left transition hover:border-accent/40"
        >
          <div className="font-mono text-[11px] uppercase tracking-[0.16em] text-accent">
            Agent 02
          </div>
          <div className="mt-1.5 text-lg font-semibold text-[#e8f4f6]">
            Technical Interview
          </div>
          <p className="mt-1 text-sm text-[#8eb8c0]">
            Dynamically generated coding questions, live timer, instant code
            review, complexity analysis, and final report.
          </p>
          <div className="mt-4 inline-flex items-center gap-1.5 text-xs font-medium text-accent">
            Launch session{" "}
            <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-1" />
          </div>
        </button>

        <button
          onClick={() => onNavigate("hr")}
          className="edu-card group p-6 text-left transition hover:border-accent/40"
        >
          <div className="font-mono text-[11px] uppercase tracking-[0.16em] text-accent">
            Agent 03
          </div>
          <div className="mt-1.5 text-lg font-semibold text-[#e8f4f6]">
            HR Interview Simulator
          </div>
          <p className="mt-1 text-sm text-[#8eb8c0]">
            Realistic multi-turn behavioral interview tailored to your role and
            experience, ending with actionable feedback.
          </p>
          <div className="mt-4 inline-flex items-center gap-1.5 text-xs font-medium text-accent">
            Start interview{" "}
            <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-1" />
          </div>
        </button>

        <button
          onClick={() => onNavigate("resume")}
          className="edu-card group p-6 text-left transition hover:border-accent/40"
        >
          <div className="font-mono text-[11px] uppercase tracking-[0.16em] text-accent">
            Agent 04
          </div>
          <div className="mt-1.5 text-lg font-semibold text-[#e8f4f6]">
            Resume Builder
          </div>
          <p className="mt-1 text-sm text-[#8eb8c0]">
            Classic ATS-friendly navy serif template with live preview, AI
            tailoring, and single-page PDF export.
          </p>
          <div className="mt-4 inline-flex items-center gap-1.5 text-xs font-medium text-accent">
            Build resume{" "}
            <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-1" />
          </div>
        </button>
      </div>
    </div>
  );
}

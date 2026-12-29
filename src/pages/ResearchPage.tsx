import { useState } from "react";
import ReactMarkdown from "react-markdown";
import { ArrowRight, Briefcase, Code2, FileText, Loader2 } from "lucide-react";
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
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-16">
      <div className="mb-10 max-w-2xl">
        <h1 className="text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
          Interview and study workspace
        </h1>
        <p className="mt-3 text-[15px] leading-relaxed text-secondary">
          Generate structured notes on any computer science topic, practice timed
          coding and behavioral interviews, and export clean single-page resumes.
        </p>
      </div>

      <form onSubmit={handleResearch} className="panel mb-8 p-5 sm:p-6">
        <label
          htmlFor="research-topic"
          className="mb-2 block text-[13px] font-medium text-ink"
        >
          Study guide topic
        </label>
        <div className="flex flex-col gap-3 sm:flex-row">
          <input
            id="research-topic"
            type="text"
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            placeholder="e.g. Dynamic programming, database indexing, transformers"
            className="field flex-1 px-3.5 py-2.5 text-sm"
          />
          <button
            type="submit"
            disabled={loading || !topic.trim()}
            className="btn-primary flex items-center justify-center gap-2 px-5 py-2.5 text-sm whitespace-nowrap"
          >
            {loading ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Generating
              </>
            ) : (
              <>
                Generate guide
                <ArrowRight className="h-4 w-4" />
              </>
            )}
          </button>
        </div>
        {error && <p className="alert-error mt-3 px-3 py-2 text-xs">{error}</p>}
      </form>

      {studyGuide && (
        <article className="panel prose-doc mb-10 p-6 sm:p-8">
          <div className="mb-4 flex items-center justify-between border-b border-line pb-3">
            <span className="text-sm font-medium text-ink">{topic}</span>
            <span className="font-mono text-xs text-muted">Study guide</span>
          </div>
          <ReactMarkdown>{studyGuide}</ReactMarkdown>
        </article>
      )}

      <div className="grid gap-4 md:grid-cols-3">
        <button
          onClick={() => onNavigate("technical")}
          className="panel group flex flex-col justify-between p-5 text-left transition-colors hover:border-line-strong hover:bg-elevated/60"
        >
          <div>
            <Code2 className="mb-4 h-5 w-5 text-secondary" strokeWidth={1.6} />
            <h2 className="text-[15px] font-medium text-ink">
              Technical interview
            </h2>
            <p className="mt-1.5 text-[13px] leading-relaxed text-secondary">
              Timed coding problems generated for your target role with code
              evaluation and complexity feedback.
            </p>
          </div>
          <div className="mt-5 inline-flex items-center gap-1.5 text-[13px] font-medium text-ink">
            Open
            <ArrowRight className="h-3.5 w-3.5 text-muted transition-transform group-hover:translate-x-0.5" />
          </div>
        </button>

        <button
          onClick={() => onNavigate("hr")}
          className="panel group flex flex-col justify-between p-5 text-left transition-colors hover:border-line-strong hover:bg-elevated/60"
        >
          <div>
            <Briefcase className="mb-4 h-5 w-5 text-secondary" strokeWidth={1.6} />
            <h2 className="text-[15px] font-medium text-ink">HR interview</h2>
            <p className="mt-1.5 text-[13px] leading-relaxed text-secondary">
              Multi-turn behavioral interview tailored to your experience level,
              ending with structured feedback.
            </p>
          </div>
          <div className="mt-5 inline-flex items-center gap-1.5 text-[13px] font-medium text-ink">
            Open
            <ArrowRight className="h-3.5 w-3.5 text-muted transition-transform group-hover:translate-x-0.5" />
          </div>
        </button>

        <button
          onClick={() => onNavigate("resume")}
          className="panel group flex flex-col justify-between p-5 text-left transition-colors hover:border-line-strong hover:bg-elevated/60"
        >
          <div>
            <FileText className="mb-4 h-5 w-5 text-secondary" strokeWidth={1.6} />
            <h2 className="text-[15px] font-medium text-ink">Resume builder</h2>
            <p className="mt-1.5 text-[13px] leading-relaxed text-secondary">
              Single-page ATS navy serif format with live A4 preview, optional
              AI tailoring, and clean PDF export.
            </p>
          </div>
          <div className="mt-5 inline-flex items-center gap-1.5 text-[13px] font-medium text-ink">
            Open
            <ArrowRight className="h-3.5 w-3.5 text-muted transition-transform group-hover:translate-x-0.5" />
          </div>
        </button>
      </div>
    </div>
  );
}

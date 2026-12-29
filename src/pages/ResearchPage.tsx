import { useState } from "react";
import ReactMarkdown from "react-markdown";
import { ArrowRight, Loader2 } from "lucide-react";
import { PageHeader } from "../components/PageHeader";

interface ResearchPageProps {
  initialTopic?: string;
}

export function ResearchPage({ initialTopic = "" }: ResearchPageProps) {
  const [topic, setTopic] = useState(initialTopic);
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
    <div className="min-h-[calc(100vh-96px)] bg-cream pb-16">
      <PageHeader
        eyebrow="Research Agent"
        title="Generate a structured study guide"
        subtitle="Enter any topic to get clear explanations, organized headers, and key takeaways."
      />

      <div className="relative z-10 mx-auto -mt-10 max-w-4xl px-5 sm:px-8">
        <form onSubmit={handleResearch} className="panel mb-8 p-6 sm:p-7">
        <label
          htmlFor="research-topic"
          className="mb-2 block text-xs font-bold uppercase tracking-[0.1em] text-secondary"
        >
          Topic
        </label>
        <div className="flex flex-col gap-3 sm:flex-row">
          <input
            id="research-topic"
            type="text"
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            placeholder="e.g. Dynamic programming, database indexing, transformers"
            className="field flex-1 px-4 py-3 text-sm"
          />
          <button
            type="submit"
            disabled={loading || !topic.trim()}
            className="btn-teal flex items-center justify-center gap-2 px-6 py-3 text-xs uppercase tracking-[0.06em] whitespace-nowrap"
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
        {error && <p className="alert-error mt-3 px-4 py-2.5 text-xs">{error}</p>}
      </form>

      {studyGuide && (
        <article className="panel prose-doc p-6 sm:p-8">
          <div className="mb-4 flex items-center justify-between border-b border-line pb-3">
            <span className="text-sm font-bold text-ink">{topic}</span>
            <span className="rounded-full bg-teal-soft px-3 py-1 font-mono text-[10px] font-semibold uppercase text-teal">
              Study guide
            </span>
          </div>
          <ReactMarkdown>{studyGuide}</ReactMarkdown>
        </article>
      )}
      </div>
    </div>
  );
}

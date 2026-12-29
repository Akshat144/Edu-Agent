import { useState } from "react";
import ReactMarkdown from "react-markdown";
import { ArrowRight, Loader2 } from "lucide-react";
import { SplitPageLayout } from "../components/SplitPageLayout";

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
    <SplitPageLayout
      eyebrow="Research Agent"
      title="Generate a structured study guide"
      subtitle="Enter any topic to get clear explanations, organized headers, and key takeaways."
      below={
        studyGuide ? (
          <article className="panel prose-doc p-6 sm:p-8">
            <div className="mb-4 flex items-center justify-between border-b border-line pb-3">
              <span className="text-sm font-bold text-ink">{topic}</span>
              <span className="rounded-full bg-teal-soft px-3 py-1 font-mono text-[10px] font-semibold uppercase text-teal">
                Study guide
              </span>
            </div>
            <ReactMarkdown>{studyGuide}</ReactMarkdown>
          </article>
        ) : undefined
      }
    >
      <form onSubmit={handleResearch} className="space-y-3">
        <div>
          <label
            htmlFor="research-topic"
            className="mb-1 block font-condensed text-[12px] font-bold uppercase tracking-[0.08em] text-ink"
          >
            Topic
          </label>
          <input
            id="research-topic"
            type="text"
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            placeholder="e.g. Dynamic programming, SQL joins"
            className="field w-full px-3.5 py-2.5 text-sm"
          />
        </div>

        {error && <p className="alert-error px-3.5 py-2 text-xs">{error}</p>}

        <button
          type="submit"
          disabled={loading || !topic.trim()}
          className="btn-peach flex w-full items-center justify-center gap-2 py-3 text-[14px] uppercase"
        >
          <span className="inline-flex items-center gap-2">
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
          </span>
        </button>
      </form>
    </SplitPageLayout>
  );
}

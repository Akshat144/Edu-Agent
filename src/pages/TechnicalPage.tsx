import { useEffect, useRef, useState } from "react";
import ReactMarkdown from "react-markdown";
import { CheckCircle2, Clock, Loader2, Play, RotateCcw } from "lucide-react";
import { SplitPageLayout } from "../components/SplitPageLayout";
import type { CodeEvaluation, TechConfig, TechQuestion } from "../types";

type Stage = "setup" | "interview" | "report";

function formatTime(seconds: number) {
  const clamped = Math.max(0, Math.floor(seconds));
  const h = Math.floor(clamped / 3600);
  const m = Math.floor((clamped % 3600) / 60);
  const s = clamped % 60;
  const pad = (n: number) => String(n).padStart(2, "0");
  return h > 0 ? `${pad(h)}:${pad(m)}:${pad(s)}` : `${pad(m)}:${pad(s)}`;
}

export function TechnicalPage() {
  const [stage, setStage] = useState<Stage>("setup");
  const [config, setConfig] = useState<TechConfig>({
    role: "",
    difficulty: "Medium",
    language: "Python",
    numQuestions: 3,
  });
  const [questions, setQuestions] = useState<TechQuestion[]>([]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [evaluations, setEvaluations] = useState<Record<number, CodeEvaluation>>({});
  const [evaluatingByIdx, setEvaluatingByIdx] = useState<Record<number, boolean>>({});
  const [evalErrors, setEvalErrors] = useState<Record<number, string>>({});
  const [report, setReport] = useState("");
  const [remainingSeconds, setRemainingSeconds] = useState(0);
  const [loading, setLoading] = useState(false);
  const [finalizing, setFinalizing] = useState(false);
  const [error, setError] = useState("");

  const pendingEvalsRef = useRef<Record<number, Promise<CodeEvaluation | null>>>({});
  const latestEvalsRef = useRef<Record<number, CodeEvaluation>>({});

  useEffect(() => {
    if (stage !== "interview" || remainingSeconds <= 0) return;
    const id = window.setInterval(() => {
      setRemainingSeconds((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => window.clearInterval(id);
  }, [stage, remainingSeconds]);

  async function startInterview(e: React.FormEvent) {
    e.preventDefault();
    if (!config.role.trim()) return;
    setLoading(true);
    setError("");
    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), 35000);
    try {
      const res = await fetch("/api/questions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(config),
        signal: controller.signal,
      });
      const data = (await res.json()) as { questions?: TechQuestion[]; error?: string };
      if (!res.ok || data.error || !data.questions?.length) {
        throw new Error(data.error || "Could not generate questions.");
      }
      setQuestions(data.questions);
      setAnswers({});
      setEvaluations({});
      setEvaluatingByIdx({});
      setEvalErrors({});
      pendingEvalsRef.current = {};
      latestEvalsRef.current = {};
      setCurrentIdx(0);
      setReport("");
      setRemainingSeconds(config.numQuestions * 10 * 60);
      setStage("interview");
    } catch (err) {
      if (err instanceof Error && err.name === "AbortError") {
        setError("Generating questions took too long. Please try again.");
      } else {
        setError(err instanceof Error ? err.message : "Failed to start interview.");
      }
    } finally {
      window.clearTimeout(timeoutId);
      setLoading(false);
    }
  }

  function startBackgroundEvaluation(idx: number, q: TechQuestion, code: string) {
    setEvaluatingByIdx((prev) => ({ ...prev, [idx]: true }));
    setEvalErrors((prev) => {
      const next = { ...prev };
      delete next[idx];
      return next;
    });

    const promise = (async (): Promise<CodeEvaluation | null> => {
      try {
        const res = await fetch("/api/evaluate", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            mode: "code",
            question: q,
            code,
            language: config.language,
          }),
        });
        const data = (await res.json()) as { evaluation?: CodeEvaluation; error?: string };
        if (!res.ok || data.error || !data.evaluation) {
          throw new Error(data.error || "Evaluation failed.");
        }
        latestEvalsRef.current = { ...latestEvalsRef.current, [idx]: data.evaluation };
        setEvaluations((prev) => ({ ...prev, [idx]: data.evaluation! }));
        return data.evaluation;
      } catch (err) {
        const message = err instanceof Error ? err.message : "Failed to evaluate code.";
        setEvalErrors((prev) => ({ ...prev, [idx]: message }));
        return null;
      } finally {
        setEvaluatingByIdx((prev) => ({ ...prev, [idx]: false }));
        delete pendingEvalsRef.current[idx];
      }
    })();

    pendingEvalsRef.current[idx] = promise;
    return promise;
  }

  function submitAndNext() {
    const idx = currentIdx;
    const q = questions[idx];
    const code = answers[idx] || "";
    setError("");

    if (q && code.trim()) {
      void startBackgroundEvaluation(idx, q, code);
    }

    if (idx < questions.length - 1) {
      setCurrentIdx(idx + 1);
    } else {
      void finishInterview();
    }
  }

  async function finishInterview() {
    setLoading(true);
    setFinalizing(true);
    setError("");
    try {
      const pending = Object.values(pendingEvalsRef.current);
      if (pending.length > 0) {
        await Promise.all(pending);
      }
      setFinalizing(false);

      const finalEvals = latestEvalsRef.current;
      const res = await fetch("/api/evaluate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          mode: "report",
          config,
          answers: questions
            .map((q, i) => ({ title: q.title, code: answers[i] || "" }))
            .filter((a) => a.code.trim().length > 0),
          evaluations: Object.values(finalEvals),
        }),
      });
      const data = (await res.json()) as { report?: string; error?: string };
      if (!res.ok || data.error) {
        throw new Error(data.error || "Failed to generate report.");
      }
      setReport(data.report || "");
      setStage("report");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not generate report.");
    } finally {
      setFinalizing(false);
      setLoading(false);
    }
  }

  if (stage === "setup") {
    return (
      <SplitPageLayout
        eyebrow="Technical Interview"
        title="Configure your coding session"
        subtitle="Enter a target role and difficulty to generate a fresh problem set with instant review."
      >
        <form onSubmit={startInterview} className="space-y-3">
          <div>
            <label
              htmlFor="tech-role"
              className="mb-1 block font-condensed text-[12px] font-bold uppercase tracking-[0.08em] text-ink"
            >
              Target role
            </label>
            <input
              id="tech-role"
              type="text"
              value={config.role}
              onChange={(e) => setConfig({ ...config, role: e.target.value })}
              placeholder="e.g. Software Engineer, Backend Intern"
              className="field w-full px-3.5 py-2.5 text-sm"
            />
          </div>

          <div className="grid gap-3 sm:grid-cols-3">
            <div>
              <label
                htmlFor="tech-difficulty"
                className="mb-1 block font-condensed text-[12px] font-bold uppercase tracking-[0.08em] text-ink"
              >
                Difficulty
              </label>
              <select
                id="tech-difficulty"
                value={config.difficulty}
                onChange={(e) =>
                  setConfig({
                    ...config,
                    difficulty: e.target.value as TechConfig["difficulty"],
                  })
                }
                className="field w-full px-3 py-2 text-sm"
              >
                <option value="Easy">Easy</option>
                <option value="Medium">Medium</option>
                <option value="Hard">Hard</option>
                <option value="Mixed">Mixed</option>
              </select>
            </div>

            <div>
              <label
                htmlFor="tech-language"
                className="mb-1 block font-condensed text-[12px] font-bold uppercase tracking-[0.08em] text-ink"
              >
                Language
              </label>
              <select
                id="tech-language"
                value={config.language}
                onChange={(e) => setConfig({ ...config, language: e.target.value })}
                className="field w-full px-3 py-2 text-sm"
              >
                <option value="Python">Python</option>
                <option value="JavaScript">JavaScript</option>
                <option value="TypeScript">TypeScript</option>
                <option value="Java">Java</option>
                <option value="C++">C++</option>
              </select>
            </div>

            <div>
              <label
                htmlFor="tech-count"
                className="mb-1 block font-condensed text-[12px] font-bold uppercase tracking-[0.08em] text-ink"
              >
                Questions
              </label>
              <select
                id="tech-count"
                value={config.numQuestions}
                onChange={(e) =>
                  setConfig({ ...config, numQuestions: Number(e.target.value) })
                }
                className="field w-full px-3 py-2 text-sm"
              >
                <option value={3}>3</option>
                <option value={5}>5</option>
                <option value={10}>10</option>
              </select>
            </div>
          </div>

          {error && <p className="alert-error px-3.5 py-2 text-xs">{error}</p>}

          <button
            type="submit"
            disabled={loading || !config.role.trim()}
            className="btn-peach flex w-full items-center justify-center gap-2 py-3 text-[14px] uppercase"
          >
            <span className="inline-flex items-center gap-2">
              {loading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Generating questions
                </>
              ) : (
                <>
                  <Play className="h-4 w-4" />
                  Start interview
                </>
              )}
            </span>
          </button>
        </form>
      </SplitPageLayout>
    );
  }

  if (stage === "report") {
    return (
      <div className="hero-gradient min-h-screen px-5 pt-32 pb-16 sm:px-8 md:pt-28">
        <div className="mx-auto max-w-4xl space-y-6">
          <div className="panel prose-doc p-6 sm:p-8">
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3 border-b border-line pb-4">
              <span className="text-base font-bold text-ink">
                Technical interview report
              </span>
              <button
                onClick={() => setStage("setup")}
                className="btn-outline flex items-center gap-1.5 px-4 py-1.5 text-xs"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                New session
              </button>
            </div>
            <ReactMarkdown>{report}</ReactMarkdown>
          </div>

          <div className="panel space-y-4 p-6 sm:p-8">
            <h3 className="text-base font-bold text-ink">
              All submitted answers & evaluations
            </h3>
            <div className="space-y-4">
              {questions.map((q, i) => {
                const code = (answers[i] || "").trim();
                const ev = evaluations[i];
                const evalErr = evalErrors[i];
                return (
                  <div
                    key={i}
                    className="rounded-2xl border border-line bg-cream-soft p-4 sm:p-5"
                  >
                    <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                      <span className="text-sm font-bold text-ink">
                        Q{i + 1}. {q.title}
                      </span>
                      {ev ? (
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-teal-soft px-3 py-0.5 font-mono text-xs font-semibold tabular-nums text-teal">
                          <CheckCircle2 className="h-3.5 w-3.5" />
                          {ev.verdict} · {ev.score}/100
                        </span>
                      ) : code ? (
                        <span className="rounded-full bg-white px-3 py-0.5 text-xs text-secondary">
                          {evalErr ? "Evaluation failed" : "Not evaluated"}
                        </span>
                      ) : (
                        <span className="rounded-full bg-white px-3 py-0.5 text-xs text-muted">
                          Skipped
                        </span>
                      )}
                    </div>

                    {code ? (
                      <pre className="mt-2 overflow-x-auto rounded-xl border border-line bg-white p-3 font-mono text-xs leading-relaxed text-ink">
                        <code>{code}</code>
                      </pre>
                    ) : (
                      <p className="mt-2 text-xs italic text-muted">
                        No answer submitted for this question.
                      </p>
                    )}

                    {ev && (
                      <div className="mt-3 space-y-1.5 border-t border-line pt-3 text-xs">
                        <div className="flex flex-wrap gap-5 font-mono font-semibold text-teal-dark">
                          <span>Time: {ev.time_complexity}</span>
                          <span>Space: {ev.space_complexity}</span>
                        </div>
                        <p className="text-sm leading-relaxed text-[#36454b]">
                          {ev.feedback}
                        </p>
                      </div>
                    )}

                    {evalErr && (
                      <p className="alert-error mt-3 px-3 py-2 text-xs">{evalErr}</p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    );
  }

  const currentQuestion = questions[currentIdx];
  const currentEval = evaluations[currentIdx];
  const currentEvaluating = Boolean(evaluatingByIdx[currentIdx]);
  const currentEvalError = evalErrors[currentIdx];
  const activeBgCount = Object.values(evaluatingByIdx).filter(Boolean).length;
  const isLastQuestion = currentIdx === questions.length - 1;

  return (
    <div className="hero-gradient min-h-screen px-5 pt-32 pb-12 sm:px-8 md:pt-28">
      <div className="mx-auto max-w-7xl">
      <div className="panel mb-5 flex flex-wrap items-center justify-between gap-3 px-5 py-3.5">
        <div className="text-sm text-secondary">
          <span className="font-bold text-ink">{config.role}</span> ·{" "}
          {config.difficulty} · {config.language}
        </div>
        <div className="flex flex-wrap items-center gap-2.5">
          {activeBgCount > 0 && (
            <span className="inline-flex items-center gap-1.5 rounded-full bg-peach/60 px-3 py-1 text-xs font-medium text-ink">
              <Loader2 className="h-3.5 w-3.5 animate-spin text-teal" />
              Evaluating {activeBgCount} in background
            </span>
          )}
          <div className="flex items-center gap-2 rounded-full bg-teal-soft px-3.5 py-1 font-mono text-sm font-semibold tabular-nums text-teal">
            <Clock className="h-4 w-4" />
            {formatTime(remainingSeconds)}
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-1.5">
          {questions.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrentIdx(i)}
              title={
                evaluatingByIdx[i]
                  ? "Evaluating in background..."
                  : evaluations[i]
                    ? `Evaluated (${evaluations[i].score}/100)`
                    : `Question ${i + 1}`
              }
              className={`relative h-8 w-8 rounded-full font-mono text-xs font-semibold tabular-nums transition-colors ${
                i === currentIdx
                  ? "bg-teal text-white"
                  : evaluations[i]
                    ? "bg-peach text-ink"
                    : evaluatingByIdx[i]
                      ? "border border-teal bg-teal-soft text-teal"
                      : "border border-line bg-cream-soft text-secondary hover:border-teal"
              }`}
            >
              {evaluatingByIdx[i] && i !== currentIdx ? (
                <Loader2 className="mx-auto h-3.5 w-3.5 animate-spin" />
              ) : (
                i + 1
              )}
            </button>
          ))}
        </div>
      </div>

      {error && <p className="alert-error mb-4 px-4 py-2.5 text-xs">{error}</p>}
      {currentEvalError && (
        <p className="alert-error mb-4 px-4 py-2.5 text-xs">
          Background evaluation failed for Q{currentIdx + 1}: {currentEvalError}
        </p>
      )}

      <div className="grid gap-5 lg:grid-cols-2">
        <div className="panel space-y-5 p-6">
          <div>
            <div className="font-mono text-xs font-semibold tabular-nums text-teal">
              Question {currentIdx + 1} of {questions.length}
            </div>
            <h2 className="mt-1 text-xl font-bold tracking-tight text-ink">
              {currentQuestion.title}
            </h2>
          </div>
          <p className="text-sm leading-relaxed text-[#36454b]">
            {currentQuestion.description}
          </p>

          <div>
            <div className="mb-2 text-xs font-bold uppercase tracking-[0.1em] text-secondary">
              Examples
            </div>
            <div className="space-y-2">
              {currentQuestion.examples.map((ex, i) => (
                <div
                  key={i}
                  className="rounded-xl border border-line bg-cream-soft p-3 font-mono text-xs"
                >
                  <div className="text-secondary">Input: {ex.input}</div>
                  <div className="mt-1 font-semibold text-teal-dark">
                    Output: {ex.output}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <div className="mb-1.5 text-xs font-bold uppercase tracking-[0.1em] text-secondary">
              Constraints
            </div>
            <ul className="list-disc space-y-1 pl-5 text-xs text-secondary">
              {currentQuestion.constraints.map((c, i) => (
                <li key={i}>{c}</li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex flex-col gap-4">
          <div className="panel flex flex-1 flex-col p-5">
            <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-bold uppercase tracking-[0.1em] text-secondary">
                Solution ({config.language})
              </span>
              {currentEvaluating ? (
                <span className="inline-flex items-center gap-1.5 rounded-full bg-peach/60 px-3 py-1 text-xs font-medium text-ink">
                  <Loader2 className="h-3.5 w-3.5 animate-spin text-teal" />
                  Evaluating in background...
                </span>
              ) : (
                currentEval && (
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-teal-soft px-3 py-1 font-mono text-xs font-semibold tabular-nums text-teal">
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    {currentEval.verdict} · {currentEval.score}/100
                  </span>
                )
              )}
            </div>
            <textarea
              value={answers[currentIdx] || ""}
              onChange={(e) =>
                setAnswers((prev) => ({ ...prev, [currentIdx]: e.target.value }))
              }
              spellCheck={false}
              placeholder={`Write your ${config.language} solution here`}
              className="field min-h-[300px] flex-1 resize-y p-3.5 font-mono text-xs leading-relaxed"
            />
            <div className="mt-4 flex flex-wrap gap-2.5">
              <button
                onClick={submitAndNext}
                disabled={loading || !(answers[currentIdx] || "").trim()}
                className="btn-teal flex items-center gap-2 px-5 py-2.5 text-xs uppercase tracking-[0.06em]"
              >
                {loading && isLastQuestion ? (
                  <>
                    <Loader2 className="h-3.5 w-3.5 animate-spin" />
                    {finalizing ? "Finalizing evaluations..." : "Generating report..."}
                  </>
                ) : isLastQuestion ? (
                  "Submit & finish"
                ) : (
                  "Submit & next"
                )}
              </button>
              <button
                onClick={finishInterview}
                disabled={loading}
                className="btn-outline px-5 py-2.5 text-xs"
              >
                {loading
                  ? finalizing
                    ? "Finalizing evaluations..."
                    : "Generating report..."
                  : "Finish & view report"}
              </button>
            </div>
          </div>

          {currentEval && (
            <div className="panel space-y-2 p-5 text-xs">
              <div className="flex flex-wrap gap-6 font-mono font-semibold text-teal-dark">
                <span>Time: {currentEval.time_complexity}</span>
                <span>Space: {currentEval.space_complexity}</span>
              </div>
              <p className="text-sm leading-relaxed text-[#36454b]">
                {currentEval.feedback}
              </p>
            </div>
          )}
        </div>
      </div>
      </div>
    </div>
  );
}

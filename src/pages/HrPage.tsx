import { useState } from "react";
import ReactMarkdown from "react-markdown";
import { Loader2, RotateCcw, Send } from "lucide-react";
import type { HrConfig, HrMessage } from "../types";

type Stage = "setup" | "interview" | "report";

export function HrPage() {
  const [stage, setStage] = useState<Stage>("setup");
  const [config, setConfig] = useState<HrConfig>({
    name: "",
    role: "",
    experience: "Fresher / Entry-level",
    maxTurns: 5,
  });
  const [chat, setChat] = useState<HrMessage[]>([]);
  const [turn, setTurn] = useState(0);
  const [input, setInput] = useState("");
  const [report, setReport] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function requestNextQuestion(nextChat: HrMessage[], nextTurn: number) {
    const res = await fetch("/api/hr", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        mode: "turn",
        ...config,
        turn: nextTurn,
        chat: nextChat,
      }),
    });
    const data = (await res.json()) as { question?: string; error?: string };
    if (!res.ok || data.error || !data.question) {
      throw new Error(data.error || "Could not get interviewer response.");
    }
    setChat([...nextChat, { role: "interviewer", text: data.question }]);
    setTurn(nextTurn + 1);
  }

  async function startInterview(e: React.FormEvent) {
    e.preventDefault();
    if (!config.name.trim() || !config.role.trim()) return;
    setLoading(true);
    setError("");
    setChat([]);
    setTurn(0);
    setReport("");
    try {
      await requestNextQuestion([], 0);
      setStage("interview");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to start HR interview.");
    } finally {
      setLoading(false);
    }
  }

  async function sendAnswer(e: React.FormEvent) {
    e.preventDefault();
    if (!input.trim() || loading) return;

    const updatedChat: HrMessage[] = [
      ...chat,
      { role: "candidate", text: input.trim() },
    ];
    setChat(updatedChat);
    setInput("");
    setLoading(true);
    setError("");

    try {
      if (turn >= config.maxTurns) {
        await generateReport(updatedChat);
      } else {
        await requestNextQuestion(updatedChat, turn);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to continue interview.");
    } finally {
      setLoading(false);
    }
  }

  async function generateReport(finalChat: HrMessage[]) {
    const res = await fetch("/api/hr", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ mode: "report", ...config, chat: finalChat }),
    });
    const data = (await res.json()) as { report?: string; error?: string };
    if (!res.ok || data.error) {
      throw new Error(data.error || "Failed to generate HR report.");
    }
    setReport(data.report || "");
    setStage("report");
  }

  if (stage === "setup") {
    return (
      <div className="mx-auto max-w-xl px-4 py-12 sm:px-6">
        <div className="mb-6">
          <h1 className="text-2xl font-semibold tracking-tight text-ink">
            HR interview
          </h1>
          <p className="mt-1.5 text-sm text-secondary">
            Practice a conversational behavioral interview tailored to your role.
          </p>
        </div>

        <form onSubmit={startInterview} className="panel space-y-5 p-6">
          <div>
            <label
              htmlFor="hr-name"
              className="mb-1.5 block text-[13px] font-medium text-ink"
            >
              Your name
            </label>
            <input
              id="hr-name"
              type="text"
              value={config.name}
              onChange={(e) => setConfig({ ...config, name: e.target.value })}
              placeholder="e.g. Alex"
              className="field w-full px-3.5 py-2.5 text-sm"
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="hr-role"
                className="mb-1.5 block text-[13px] font-medium text-ink"
              >
                Target role
              </label>
              <input
                id="hr-role"
                type="text"
                value={config.role}
                onChange={(e) => setConfig({ ...config, role: e.target.value })}
                placeholder="e.g. Software Engineer"
                className="field w-full px-3.5 py-2.5 text-sm"
              />
            </div>

            <div>
              <label
                htmlFor="hr-exp"
                className="mb-1.5 block text-[13px] font-medium text-ink"
              >
                Experience level
              </label>
              <select
                id="hr-exp"
                value={config.experience}
                onChange={(e) => setConfig({ ...config, experience: e.target.value })}
                className="field w-full px-3 py-2.5 text-sm"
              >
                <option value="Fresher / Entry-level">Fresher / Entry-level</option>
                <option value="1-3 years">1–3 years</option>
                <option value="3-5 years">3–5 years</option>
                <option value="Senior (5+ years)">Senior (5+ years)</option>
              </select>
            </div>
          </div>

          {error && <p className="alert-error px-3 py-2 text-xs">{error}</p>}

          <button
            type="submit"
            disabled={loading || !config.name.trim() || !config.role.trim()}
            className="btn-primary flex w-full items-center justify-center gap-2 py-2.5 text-sm"
          >
            {loading ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Starting
              </>
            ) : (
              "Begin interview"
            )}
          </button>
        </form>
      </div>
    );
  }

  if (stage === "report") {
    return (
      <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
        <div className="panel prose-doc p-6 sm:p-8">
          <div className="mb-5 flex items-center justify-between border-b border-line pb-4">
            <span className="text-base font-semibold text-ink">
              HR feedback report
            </span>
            <button
              onClick={() => setStage("setup")}
              className="btn-secondary flex items-center gap-1.5 px-3 py-1.5 text-xs"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              New interview
            </button>
          </div>
          <ReactMarkdown>{report}</ReactMarkdown>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6">
      <div className="panel mb-4 flex items-center justify-between px-4 py-3">
        <div className="text-sm text-secondary">
          <span className="font-medium text-ink">{config.role}</span> ·{" "}
          {config.experience}
        </div>
        <div className="font-mono text-xs tabular-nums text-muted">
          Turn {turn} / {config.maxTurns}
        </div>
      </div>

      <div className="panel mb-4 space-y-4 p-5">
        {chat.map((msg, i) => (
          <div
            key={i}
            className={`flex ${
              msg.role === "candidate" ? "justify-end" : "justify-start"
            }`}
          >
            <div
              className={`max-w-[82%] rounded-xl px-4 py-3 text-sm leading-relaxed ${
                msg.role === "interviewer"
                  ? "border border-line bg-bg text-ink"
                  : "bg-elevated text-ink ring-1 ring-inset ring-line-strong"
              }`}
            >
              <div className="mb-1 text-[11px] font-medium text-muted">
                {msg.role === "interviewer" ? "Interviewer" : config.name}
              </div>
              {msg.text}
            </div>
          </div>
        ))}
        {loading && (
          <div className="flex items-center gap-2 text-xs text-muted">
            <Loader2 className="h-3.5 w-3.5 animate-spin" />
            Interviewer is typing...
          </div>
        )}
      </div>

      {error && <p className="alert-error mb-3 px-3 py-2 text-xs">{error}</p>}

      <form onSubmit={sendAnswer} className="flex gap-2">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type your response"
          className="field flex-1 px-4 py-2.5 text-sm"
        />
        <button
          type="submit"
          disabled={loading || !input.trim()}
          className="btn-primary flex items-center gap-2 px-5 py-2.5 text-sm"
        >
          <Send className="h-4 w-4" />
          Send
        </button>
      </form>
    </div>
  );
}

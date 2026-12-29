import { useState } from "react";
import ReactMarkdown from "react-markdown";
import { Loader2, RotateCcw, Send } from "lucide-react";
import type { HrConfig, HrMessage } from "../types";

type Stage = "setup" | "interview" | "report";

export function HrPage() {
  const [stage, setStage] = useState<Stage>("setup");
  const [config, setConfig] = useState<HrConfig>({
    name: "",
    role: "Software Engineer",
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
    if (!config.name.trim()) return;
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
      <div className="mx-auto max-w-2xl px-5 py-10">
        <div className="mb-6">
          <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-accent">
            HR Interview Simulator
          </div>
          <h1 className="mt-1 text-2xl font-bold text-[#e8f4f6]">
            Practice Behavioral Questions
          </h1>
          <p className="mt-1 text-sm text-[#8eb8c0]">
            Conversational HR interview tailored to your background and target
            role.
          </p>
        </div>

        <form onSubmit={startInterview} className="edu-card space-y-5 p-6">
          <div>
            <label className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.14em] text-[#8eb8c0]">
              Your Name
            </label>
            <input
              type="text"
              value={config.name}
              onChange={(e) => setConfig({ ...config, name: e.target.value })}
              placeholder="e.g. Akshat"
              className="edu-input w-full px-3.5 py-2.5 text-sm"
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.14em] text-[#8eb8c0]">
                Target Role
              </label>
              <input
                type="text"
                value={config.role}
                onChange={(e) => setConfig({ ...config, role: e.target.value })}
                className="edu-input w-full px-3.5 py-2.5 text-sm"
              />
            </div>

            <div>
              <label className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.14em] text-[#8eb8c0]">
                Experience Level
              </label>
              <select
                value={config.experience}
                onChange={(e) => setConfig({ ...config, experience: e.target.value })}
                className="edu-input w-full px-3 py-2.5 text-sm"
              >
                <option value="Fresher / Entry-level">Fresher / Entry-level</option>
                <option value="1-3 years">1-3 years</option>
                <option value="3-5 years">3-5 years</option>
                <option value="Senior (5+ years)">Senior (5+ years)</option>
              </select>
            </div>
          </div>

          {error && (
            <p className="rounded-lg border border-red-500/30 bg-red-500/10 px-3 py-2 text-xs text-red-300">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading || !config.name.trim()}
            className="edu-btn flex w-full items-center justify-center gap-2 py-3 text-sm"
          >
            {loading ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" /> Starting...
              </>
            ) : (
              "Begin HR Interview"
            )}
          </button>
        </form>
      </div>
    );
  }

  if (stage === "report") {
    return (
      <div className="mx-auto max-w-4xl px-5 py-10">
        <div className="edu-card edu-markdown p-6 sm:p-8">
          <div className="mb-4 flex items-center justify-between border-b border-accent/15 pb-3">
            <span className="font-mono text-xs uppercase tracking-[0.16em] text-accent">
              HR Feedback Report
            </span>
            <button
              onClick={() => setStage("setup")}
              className="flex items-center gap-1.5 rounded-lg border border-accent/30 px-3 py-1.5 text-xs text-accent hover:bg-accent/10"
            >
              <RotateCcw className="h-3.5 w-3.5" /> New Interview
            </button>
          </div>
          <ReactMarkdown>{report}</ReactMarkdown>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl px-5 py-8">
      <div className="edu-card mb-4 flex items-center justify-between px-5 py-3">
        <div className="font-mono text-xs text-[#8eb8c0]">
          HR Interview · {config.role} · {config.experience}
        </div>
        <div className="font-mono text-xs text-accent">
          Turn {turn} / {config.maxTurns}
        </div>
      </div>

      <div className="edu-card mb-4 space-y-4 p-5">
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
                  ? "border border-accent/15 bg-bg/80 text-ink"
                  : "border border-accent/35 bg-accent/15 text-[#e8f4f6]"
              }`}
            >
              <div className="mb-1 font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
                {msg.role === "interviewer" ? "Interviewer" : config.name}
              </div>
              {msg.text}
            </div>
          </div>
        ))}
        {loading && (
          <div className="flex items-center gap-2 font-mono text-xs text-accent">
            <Loader2 className="h-3.5 w-3.5 animate-spin" /> Interviewer is typing...
          </div>
        )}
      </div>

      {error && (
        <p className="mb-3 rounded-lg border border-red-500/30 bg-red-500/10 px-3 py-2 text-xs text-red-300">
          {error}
        </p>
      )}

      <form onSubmit={sendAnswer} className="flex gap-2">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type your response..."
          className="edu-input flex-1 px-4 py-3 text-sm"
        />
        <button
          type="submit"
          disabled={loading || !input.trim()}
          className="edu-btn flex items-center gap-2 px-5 py-3 text-sm"
        >
          <Send className="h-4 w-4" /> Send
        </button>
      </form>
    </div>
  );
}

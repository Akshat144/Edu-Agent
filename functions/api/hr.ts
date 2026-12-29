import { callGemini, errorResponse, jsonResponse, type Env } from "../_lib/gemini";

interface ChatMessage {
  role: "interviewer" | "candidate";
  text: string;
}

interface HrRequest {
  mode?: "turn" | "report";
  name?: string;
  role?: string;
  experience?: string;
  turn?: number;
  maxTurns?: number;
  chat?: ChatMessage[];
}

export const onRequestPost: PagesFunction<Env> = async (context) => {
  try {
    const body = (await context.request.json()) as HrRequest;
    const name = body.name?.trim() || "Candidate";
    const role = body.role?.trim() || "a position";
    const experience = body.experience || "Entry-level";
    const chat = body.chat ?? [];
    const turn = body.turn ?? 0;
    const maxTurns = body.maxTurns ?? 6;

    const historyText = chat
      .map((m) => `${m.role === "interviewer" ? "Interviewer" : name}: ${m.text}`)
      .join("\n");

    if (body.mode === "report") {
      const report = await callGemini(
        context.env,
        `You are a senior HR leader. Review this behavioral interview transcript for ${name} applying for ${role} (${experience}).

Transcript:
${historyText}

Write a concise markdown report with:
## Overall Impression
## Communication & Clarity
## Strengths
## Areas for Improvement
## Final Recommendation`
      );
      return jsonResponse({ report });
    }

    let prompt: string;
    if (turn === 0) {
      prompt = `You are a professional HR interviewer interviewing ${name} for ${role}. They have ${experience} of experience. Start the interview naturally and warmly. Ask them to introduce themselves. Keep it short — 2-3 sentences max.`;
    } else if (turn >= maxTurns - 1) {
      prompt = `You are a professional HR interviewer. This is the last question.
Conversation so far:
${historyText}
Ask a closing question like "Do you have any questions for us?" Keep it natural and brief.`;
    } else {
      prompt = `You are a professional HR interviewer interviewing ${name} for ${role}.
Conversation so far:
${historyText}
React briefly to their last answer (1 sentence), then ask the next natural HR interview question. Keep total response under 3 sentences. Be conversational, not robotic.`;
    }

    const question = await callGemini(context.env, prompt);
    return jsonResponse({ question });
  } catch (err) {
    return errorResponse(err);
  }
};

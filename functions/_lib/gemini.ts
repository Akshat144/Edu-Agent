export interface Env {
  GEMINI_API_KEY?: string;
  GEMINI_MODEL?: string;
}

const DEFAULT_MODEL = "gemini-3.5-flash-lite";
const FALLBACK_MODELS = ["gemini-3.5-flash-lite", "gemini-3.8-flash", "gemini-flash-latest"];

async function requestGemini(apiKey: string, model: string, prompt: string): Promise<Response> {
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(
    model
  )}:generateContent?key=${encodeURIComponent(apiKey)}`;

  return fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      contents: [{ parts: [{ text: prompt }] }],
    }),
  });
}

export async function callGemini(env: Env, prompt: string): Promise<string> {
  const apiKey = env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error("Missing GEMINI_API_KEY environment variable.");
  }

  const preferred = env.GEMINI_MODEL?.trim() || DEFAULT_MODEL;
  const modelsToTry = [preferred, ...FALLBACK_MODELS.filter((m) => m !== preferred)];

  let lastError = "Gemini API request failed.";
  for (const model of modelsToTry) {
    const res = await requestGemini(apiKey, model, prompt);

    if (res.ok) {
      const data = (await res.json()) as {
        candidates?: Array<{ content?: { parts?: Array<{ text?: string }> } }>;
      };
      const text = data.candidates?.[0]?.content?.parts?.[0]?.text;
      if (!text) {
        throw new Error("Gemini returned an empty response.");
      }
      return text.trim();
    }

    const errText = await res.text();
    lastError = `Gemini API error (${res.status}) on ${model}: ${errText}`;

    // Only fall back when a model is missing/retired/unsupported; stop on auth or quota errors
    if (res.status !== 404 && !errText.toLowerCase().includes("not found")) {
      throw new Error(lastError);
    }
  }

  throw new Error(lastError);
}

export function stripJsonFences(text: string): string {
  const trimmed = text.trim();
  if (trimmed.startsWith("```")) {
    const parts = trimmed.split("```");
    if (parts.length >= 2) {
      let body = parts[1].trim();
      if (body.toLowerCase().startsWith("json")) {
        body = body.slice(4).trim();
      }
      return body;
    }
  }
  return trimmed;
}

export function jsonResponse(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json" },
  });
}

export function errorResponse(err: unknown, status = 500): Response {
  const message = err instanceof Error ? err.message : "Unexpected server error";
  return jsonResponse({ error: message }, status);
}

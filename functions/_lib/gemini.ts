export interface Env {
  GEMINI_API_KEY?: string;
  GEMINI_MODEL?: string;
  GOOGLE_CLIENT_ID?: string;
}

const DEFAULT_MODEL = "gemini-flash-latest";
const FALLBACK_MODELS = [
  "gemini-flash-latest",
  "gemini-3.5-flash-lite",
  "gemini-3.8-flash",
  "gemini-3.1-flash-lite",
];

function extractErrorMessage(errText: string): string {
  try {
    const parsed = JSON.parse(errText) as { error?: { message?: string } };
    if (parsed.error?.message) return parsed.error.message;
  } catch {
    // plain text fallback
  }
  return errText;
}

function shouldFallback(status: number, message: string): boolean {
  if (status === 404 || status === 503 || status === 500 || status === 429) {
    return true;
  }
  const lower = message.toLowerCase();
  return (
    lower.includes("not found") ||
    lower.includes("high demand") ||
    lower.includes("unavailable") ||
    lower.includes("overloaded")
  );
}

const REQUEST_TIMEOUT_MS = 12000;

async function requestGemini(
  apiKey: string,
  model: string,
  prompt: string,
  jsonMode = false
): Promise<Response> {
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(
    model
  )}:generateContent?key=${encodeURIComponent(apiKey)}`;

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

  try {
    const body: Record<string, unknown> = {
      contents: [{ parts: [{ text: prompt }] }],
    };
    if (jsonMode) {
      body.generationConfig = { responseMimeType: "application/json" };
    }

    return await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
      signal: controller.signal,
    });
  } finally {
    clearTimeout(timeoutId);
  }
}

export async function callGemini(
  env: Env,
  prompt: string,
  options?: { jsonMode?: boolean }
): Promise<string> {
  const apiKey = env.GEMINI_API_KEY?.trim();
  if (!apiKey) {
    throw new Error(
      "Missing GEMINI_API_KEY secret in Cloudflare settings. Ensure it is set under Runtime variables and secrets (Production and Previews Base if using a preview URL) and redeploy."
    );
  }

  const preferred = env.GEMINI_MODEL?.trim() || DEFAULT_MODEL;
  const modelsToTry = [preferred, ...FALLBACK_MODELS.filter((m) => m !== preferred)];

  let lastStatus = 500;
  let lastMessage = "Gemini API request failed.";

  for (const model of modelsToTry) {
    let res: Response;
    try {
      res = await requestGemini(apiKey, model, prompt, Boolean(options?.jsonMode));
    } catch (err) {
      const isTimeout = err instanceof Error && err.name === "AbortError";
      lastStatus = isTimeout ? 504 : 500;
      lastMessage = isTimeout
        ? `Model ${model} timed out after ${REQUEST_TIMEOUT_MS / 1000}s.`
        : err instanceof Error
          ? err.message
          : "Network error calling Gemini.";
      continue;
    }

    if (res.ok) {
      const data = (await res.json()) as {
        candidates?: Array<{ content?: { parts?: Array<{ text?: string }> } }>;
      };
      const text = data.candidates?.[0]?.content?.parts?.[0]?.text;
      if (!text) {
        throw new Error("The AI model returned an empty response. Please try again.");
      }
      return text.trim();
    }

    const rawErr = await res.text();
    lastStatus = res.status;
    lastMessage = extractErrorMessage(rawErr);

    // Stop immediately on invalid API key / permission errors
    if (res.status === 401 || res.status === 403) {
      throw new Error(`Authentication error: ${lastMessage}`);
    }

    if (!shouldFallback(res.status, lastMessage)) {
      throw new Error(lastMessage);
    }
  }

  if (lastStatus === 503 || lastStatus === 429 || lastStatus === 504) {
    throw new Error(
      "Gemini is taking too long or is busy right now. Please try again in a few seconds."
    );
  }
  throw new Error(lastMessage);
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
  const message =
    err instanceof Error
      ? err.message
      : typeof err === "string" && err.trim()
        ? err
        : "Unexpected server error";
  return jsonResponse({ error: message }, status);
}

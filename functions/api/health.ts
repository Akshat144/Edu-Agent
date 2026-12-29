import { jsonResponse, type Env } from "../_lib/gemini";

export const onRequestGet: PagesFunction<Env> = async (context) => {
  return jsonResponse({
    ok: true,
    hasGeminiKey: Boolean(context.env.GEMINI_API_KEY?.trim()),
    model: context.env.GEMINI_MODEL || "gemini-flash-latest",
  });
};

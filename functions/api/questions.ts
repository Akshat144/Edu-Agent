import {
  callGemini,
  errorResponse,
  jsonResponse,
  stripJsonFences,
  type Env,
} from "../_lib/gemini";

interface QuestionsRequest {
  role?: string;
  difficulty?: string;
  language?: string;
  numQuestions?: number;
}

export const onRequestPost: PagesFunction<Env> = async (context) => {
  try {
    const body = (await context.request.json()) as QuestionsRequest;
    const role = body.role?.trim() || "Software Engineer";
    const difficulty = body.difficulty || "Medium";
    const language = body.language || "Python";
    const numQuestions = Math.min(Math.max(Number(body.numQuestions) || 5, 1), 15);

    const prompt = `You are a technical interviewer. Generate exactly ${numQuestions} unique coding interview questions for a ${role} position.
Difficulty: ${difficulty}. The candidate will code in ${language}.

Return ONLY a valid JSON array with no extra text. Each item must have exactly these keys:
- "title": short problem name
- "description": full problem statement (2-3 sentences)
- "examples": list of 2 objects with "input" and "output" string keys
- "constraints": list of 2-3 constraint strings
- "test_cases": list of 3 objects with "input" and "expected" string keys`;

    const raw = await callGemini(context.env, prompt, { jsonMode: true });
    const questions = JSON.parse(stripJsonFences(raw));

    return jsonResponse({ questions });
  } catch (err) {
    return errorResponse(err);
  }
};

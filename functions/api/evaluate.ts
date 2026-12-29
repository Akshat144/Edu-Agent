import {
  callGemini,
  errorResponse,
  jsonResponse,
  stripJsonFences,
  type Env,
} from "../_lib/gemini";

interface EvaluateRequest {
  mode?: "code" | "report";
  question?: {
    title: string;
    description: string;
    test_cases: Array<{ input: string; expected: string }>;
  };
  code?: string;
  language?: string;
  config?: {
    role: string;
    difficulty: string;
    language: string;
    numQuestions: number;
  };
  answers?: Array<{ title: string; code: string }>;
  evaluations?: Array<{ score?: number; verdict?: string }>;
}

export const onRequestPost: PagesFunction<Env> = async (context) => {
  try {
    const body = (await context.request.json()) as EvaluateRequest;

    if (body.mode === "report" && body.config) {
      const evaluations = body.evaluations ?? [];
      const answers = body.answers ?? [];
      const avgScore = evaluations.length
        ? Math.round(evaluations.reduce((sum, e) => sum + (e.score ?? 0), 0) / evaluations.length)
        : 0;

      const report = await callGemini(
        context.env,
        `You are a senior technical interviewer. Write a final interview report.

Candidate info: Role=${body.config.role}, Difficulty=${body.config.difficulty}, Language=${body.config.language}
Overall score: ${avgScore}/100
Questions attempted: ${answers.length}/${body.config.numQuestions}
Per-question scores: ${JSON.stringify(evaluations.map((e) => e.score ?? 0))}
Per-question verdicts: ${JSON.stringify(evaluations.map((e) => e.verdict ?? ""))}

Write a concise report with these exact markdown sections:
## Overall Performance
## Strong Areas
## Weak Areas
## Topics to Revise
## Recommendation`
      );

      return jsonResponse({ report, avgScore });
    }

    if (!body.question || !body.code) {
      return jsonResponse({ error: "Missing question or code submission." }, 400);
    }

    const language = body.language || "Python";
    const prompt = `You are a strict code reviewer. Evaluate this ${language} code for the following problem.

Problem: ${body.question.title}
Description: ${body.question.description}
Test cases: ${JSON.stringify(body.question.test_cases)}

Submitted code:
\`\`\`${language}
${body.code}
\`\`\`

Return ONLY a valid JSON object with these keys:
- "verdict": one of "Pass", "Partial", "Fail"
- "score": integer 0-100
- "test_results": list of objects with "input", "expected", "verdict" ("Pass"/"Fail")
- "feedback": 2-3 sentences on code quality and correctness
- "time_complexity": e.g. "O(n)"
- "space_complexity": e.g. "O(1)"`;

    const raw = await callGemini(context.env, prompt);
    const evaluation = JSON.parse(stripJsonFences(raw));
    return jsonResponse({ evaluation });
  } catch (err) {
    return errorResponse(err);
  }
};

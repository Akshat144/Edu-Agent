import {
  callGemini,
  errorResponse,
  jsonResponse,
  stripJsonFences,
  type Env,
} from "../_lib/gemini";

interface ResumePolishRequest {
  mode?: "summary" | "bullets" | "tailor";
  targetRole?: string;
  jobDescription?: string;
  resume?: {
    name?: string;
    subtitle?: string;
    summary?: string;
    education?: Array<{
      institution: string;
      degree: string;
      dates: string;
      details: string;
    }>;
    skills?: Array<{ category: string; items: string }>;
    experience?: Array<{
      role: string;
      company: string;
      dates: string;
      bullets: string[];
      technologies: string;
    }>;
    projects?: Array<{
      title: string;
      dates: string;
      githubUrl: string;
      liveUrl: string;
      bullets: string[];
      technologies: string;
    }>;
    achievements?: string[];
  };
  sectionTitle?: string;
  bullets?: string[];
  technologies?: string;
}

export const onRequestPost: PagesFunction<Env> = async (context) => {
  try {
    const body = (await context.request.json()) as ResumePolishRequest;
    const mode = body.mode || "tailor";
    const targetRole = body.targetRole?.trim() || "Software / AI Engineer";
    const jdContext = body.jobDescription?.trim()
      ? `\nTarget Job Description:\n${body.jobDescription.trim()}\n`
      : "";

    if (mode === "summary") {
      const prompt = `You are an expert technical resume writer. Write a crisp, ATS-friendly PROFESSIONAL SUMMARY (2 to 3 sentences, max 55 words) for a ${targetRole} candidate.
Use strong, factual phrasing based ONLY on the provided resume data—do NOT invent companies, metrics, or skills not present.
${jdContext}
Resume data:
${JSON.stringify(body.resume || {})}

Return ONLY the plain summary paragraph with no quotes, markdown, or headings.`;
      const summary = await callGemini(context.env, prompt);
      return jsonResponse({ summary });
    }

    if (mode === "bullets") {
      const prompt = `You are an expert technical resume writer. Rewrite the following resume bullet points for "${body.sectionTitle || "Experience"}" targeting a ${targetRole} role.
Rules:
- Start each bullet with a strong action verb (e.g., Engineered, Architected, Developed, Optimized, Implemented).
- Keep each bullet concise (1-2 lines), clear, and ATS-friendly.
- Preserve all real numbers and technologies. Do NOT fabricate fake metrics or claims.
- Return ONLY a valid JSON array of strings.
${jdContext}
Technologies: ${body.technologies || "N/A"}
Bullets:
${JSON.stringify(body.bullets || [])}`;
      const raw = await callGemini(context.env, prompt);
      const bullets = JSON.parse(stripJsonFences(raw)) as string[];
      return jsonResponse({ bullets });
    }

    // mode === "tailor"
    const prompt = `You are an expert ATS resume writer. Polish the summary, work experience bullets, and project bullets of the following resume for a ${targetRole} role.
Rules:
- Keep ALL names, dates, links, companies, institutions, CGPA, credential IDs, and technologies accurate.
- Do NOT fabricate fake numbers, fake experience, or skills the candidate didn't mention.
- Keep the summary 2-3 crisp sentences (under 55 words).
- Keep each bullet sharp, action-verb-led, and 1-2 lines max so the entire resume stays on a single page.
${jdContext}
Return ONLY a valid JSON object with these exact keys:
{
  "summary": "string",
  "experience": [{ "bullets": ["string", ...] }],
  "projects": [{ "bullets": ["string", ...] }]
}
Match the exact array lengths of experience (${body.resume?.experience?.length ?? 0}) and projects (${body.resume?.projects?.length ?? 0}).

Current resume:
${JSON.stringify({
  subtitle: body.resume?.subtitle,
  summary: body.resume?.summary,
  skills: body.resume?.skills,
  experience: body.resume?.experience,
  projects: body.resume?.projects,
})}`;

    const raw = await callGemini(context.env, prompt);
    const tailored = JSON.parse(stripJsonFences(raw));
    return jsonResponse({ tailored });
  } catch (err) {
    return errorResponse(err);
  }
};

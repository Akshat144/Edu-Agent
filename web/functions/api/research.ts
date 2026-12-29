import { callGemini, errorResponse, jsonResponse, type Env } from "../_lib/gemini";

interface ResearchRequest {
  topic?: string;
}

export const onRequestPost: PagesFunction<Env> = async (context) => {
  try {
    const body = (await context.request.json()) as ResearchRequest;
    const topic = body.topic?.trim();
    if (!topic) {
      return jsonResponse({ error: "Please provide a topic to research." }, 400);
    }

    const rawResearch = await callGemini(
      context.env,
      `You are a Researcher. Provide deep, accurate scientific and technical facts about: ${topic}.`
    );

    const studyGuide = await callGemini(
      context.env,
      `You are a Writer. Turn the following research into a clean, professional study guide with structured markdown headers, concise bullet points, and key takeaways:\n\n${rawResearch}`
    );

    return jsonResponse({ topic, rawResearch, studyGuide });
  } catch (err) {
    return errorResponse(err);
  }
};

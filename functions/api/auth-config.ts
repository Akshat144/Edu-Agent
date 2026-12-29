import { jsonResponse, type Env } from "../_lib/gemini";

export const onRequestGet: PagesFunction<Env> = async (context) => {
  const googleClientId = context.env.GOOGLE_CLIENT_ID?.trim() || "";
  return jsonResponse({
    googleClientId,
    enabled: Boolean(googleClientId),
  });
};

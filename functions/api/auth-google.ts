import { errorResponse, jsonResponse, type Env } from "../_lib/gemini";

interface GoogleTokenInfo {
  sub?: string;
  aud?: string;
  email?: string;
  email_verified?: string | boolean;
  name?: string;
  picture?: string;
  error_description?: string;
}

export const onRequestPost: PagesFunction<Env> = async (context) => {
  try {
    const clientId = context.env.GOOGLE_CLIENT_ID?.trim();
    if (!clientId) {
      return errorResponse(
        "Google Sign-In is not configured yet. Add GOOGLE_CLIENT_ID in Cloudflare settings.",
        503
      );
    }

    const body = (await context.request.json()) as { credential?: string };
    const credential = body.credential?.trim();
    if (!credential) {
      return errorResponse("Missing Google credential token.", 400);
    }

    const verifyRes = await fetch(
      `https://oauth2.googleapis.com/tokeninfo?id_token=${encodeURIComponent(
        credential
      )}`
    );

    if (!verifyRes.ok) {
      return errorResponse("Invalid or expired Google sign-in token.", 401);
    }

    const info = (await verifyRes.json()) as GoogleTokenInfo;
    if (info.aud !== clientId) {
      return errorResponse("Google token audience mismatch.", 401);
    }

    const isVerified =
      info.email_verified === true || info.email_verified === "true";
    if (!info.sub || !info.email || !isVerified) {
      return errorResponse("Google account email could not be verified.", 401);
    }

    return jsonResponse({
      user: {
        sub: info.sub,
        name: info.name || info.email.split("@")[0],
        email: info.email,
        picture: info.picture || "",
      },
    });
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Failed to verify Google sign-in.";
    return errorResponse(message, 500);
  }
};

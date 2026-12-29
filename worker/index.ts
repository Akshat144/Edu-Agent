import type { Env } from "../functions/_lib/gemini";
import { onRequestGet as authConfigGet } from "../functions/api/auth-config";
import { onRequestPost as authGooglePost } from "../functions/api/auth-google";
import { onRequestPost as evaluatePost } from "../functions/api/evaluate";
import { onRequestGet as healthGet } from "../functions/api/health";
import { onRequestPost as hrPost } from "../functions/api/hr";
import { onRequestPost as questionsPost } from "../functions/api/questions";
import { onRequestPost as researchPost } from "../functions/api/research";
import { onRequestPost as resumePost } from "../functions/api/resume";

interface WorkerEnv extends Env {
  ASSETS: Fetcher;
}

const POST_ROUTES: Record<string, PagesFunction<Env>> = {
  "/api/auth-google": authGooglePost,
  "/api/research": researchPost,
  "/api/questions": questionsPost,
  "/api/evaluate": evaluatePost,
  "/api/hr": hrPost,
  "/api/resume": resumePost,
};

function makeContext(
  request: Request<unknown, IncomingRequestCfProperties<unknown>>,
  env: WorkerEnv,
  ctx: ExecutionContext,
  functionPath: string
): EventContext<Env, string, Record<string, unknown>> {
  return {
    request,
    env,
    functionPath,
    params: {},
    data: {},
    waitUntil: (promise) => ctx.waitUntil(promise),
    passThroughOnException: () => ctx.passThroughOnException(),
    next: () => env.ASSETS.fetch(request),
  };
}

export default {
  async fetch(
    request: Request<unknown, IncomingRequestCfProperties<unknown>>,
    env: WorkerEnv,
    ctx: ExecutionContext
  ): Promise<Response> {
    const url = new URL(request.url);
    const path = url.pathname;

    if (path === "/api/health" && request.method === "GET") {
      return healthGet(makeContext(request, env, ctx, path));
    }

    if (path === "/api/auth-config" && request.method === "GET") {
      return authConfigGet(makeContext(request, env, ctx, path));
    }

    if (request.method === "POST" && POST_ROUTES[path]) {
      return POST_ROUTES[path](makeContext(request, env, ctx, path));
    }

    if (path.startsWith("/api/")) {
      return new Response(JSON.stringify({ error: "Not found" }), {
        status: 404,
        headers: { "Content-Type": "application/json" },
      });
    }

    return env.ASSETS.fetch(request);
  },
};

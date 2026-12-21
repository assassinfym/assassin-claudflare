const textHeaders = { "content-type": "text/plain; charset=UTF-8" };

export default {
  async fetch(request, env, ctx) {
    const { pathname } = new URL(request.url);

    if (pathname.startsWith("/api/")) {
      if (pathname === "/api/hello") {
        return new Response("Hello, Assassin!", { headers: textHeaders });
      }
      if (pathname === "/api/health") {
        return Response.json({ ok: true, service: "hello-assassin" });
      }
      return new Response("Not Found", {
        status: 404,
        headers: textHeaders,
      });
    }

    return env.ASSETS.fetch(request);
  },
};

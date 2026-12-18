import { pageHtml } from "./page.js";

const textHeaders = { "content-type": "text/plain; charset=UTF-8" };
const htmlHeaders = {
  "content-type": "text/html; charset=UTF-8",
  "cache-control": "no-cache",
};

export default {
  async fetch(request, env, ctx) {
    const { pathname } = new URL(request.url);

    if (pathname === "/" || pathname === "/index.html") {
      return new Response(pageHtml, { headers: htmlHeaders });
    }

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
  },
};

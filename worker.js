export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === "/") url.pathname = "/index.html";
    const res = await env.ASSETS.fetch(new Request(url, request));
    if (res.status === 404) {
      const home = await env.ASSETS.fetch(new Request(new URL("/index.html", url), request));
      return new Response(home.body, {
        status: 200,
        headers: { "content-type": "text/html; charset=utf-8" },
      });
    }
    return res;
  },
};

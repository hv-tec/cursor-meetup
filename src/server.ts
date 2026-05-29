const server = Bun.serve({
  port: 3000,
  fetch(req) {
    const url = new URL(req.url);
    const path = url.pathname;

    if (req.method === "GET" && path === "/hello") {
      return Response.json({ message: "Hello, world!" });
    }

    const nameMatch = path.match(/^\/hello\/(.+)$/);
    if (req.method === "GET" && nameMatch) {
      const name = decodeURIComponent(nameMatch[1]);
      return Response.json({ message: `Hello, ${name}!` });
    }

    return Response.json({ error: "Not Found" }, { status: 404 });
  },
});

console.log(`Server running on http://localhost:${server.port}`);

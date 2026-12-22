// Fake backend: the React programs get their data from here
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const words = ["react", "redux", "react router", "javascript", "java", "typescript", "node", "next.js", "html", "css"];

async function handler(req, res, next) {
  const url = new URL(req.url, "http://localhost");
  const json = (data) => {
    res.setHeader("Content-Type", "application/json");
    res.end(JSON.stringify(data));
  };

  if (url.pathname === "/api/search") {
    await wait(300);
    return json(words.filter((w) => w.includes(url.searchParams.get("q").toLowerCase())));
  }

  if (url.pathname === "/api/posts") {
    await wait(600);
    const page = Number(url.searchParams.get("page"));
    const items = Array.from({ length: 10 }, (_, i) => `Post ${(page - 1) * 10 + i + 1}`);
    return json({ items, hasMore: page < 5 });
  }

  if (url.pathname === "/api/chat") {
    res.setHeader("Content-Type", "text/plain; charset=utf-8");
    const reply = "Hello! This answer arrives one word at a time, just like a real AI chat. Press Stop and it ends right here.";
    for (const word of reply.split(" ")) {
      if (res.destroyed) return;
      res.write(word + " ");
      await wait(150);
    }
    return res.end();
  }

  next();
}

export default () => ({
  name: "fake-api",
  configureServer: (server) => void server.middlewares.use(handler),
});

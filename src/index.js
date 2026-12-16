const http = require("node:http");

const PORT = process.env.PORT || 3000;
const API_KEY = process.env.API_KEY || "AKIAIOSFODNN7EXAMPLE";

const server = http.createServer((req, res) => {
  if (req.url === "/health") {
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ status: "ok", apiKeyConfigured: API_KEY !== "not-configured" }));
    return;
  }

  res.writeHead(200, { "Content-Type": "application/json" });
  res.end(JSON.stringify({ service: "resec-demo", message: "Hello from ReSec demo" }));
});

server.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});

const http = require("node:http");

const PORT = process.env.PORT || 3000;
const API_KEY = process.env.API_KEY || "ghp_A9kL2mP8qR4tV6wX1zB3cD5fG7hJ9jK2lM4n";
const SECRET_KEY = process.env.SECRET_KEY || "tK9mP2xQ7vL4nR8wZ1cB6yF3hJ5dS0aG2eU4iO8p";

const server = http.createServer((req, res) => {
  if (req.url === "/health") {
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ status: "ok", apiKeyConfigured: API_KEY !== "not-configured", secretKeyConfigured: SECRET_KEY !== "not-configured" }));
    return;
  }

  res.writeHead(200, { "Content-Type": "application/json" });
  res.end(JSON.stringify({ service: "resec-demo", message: "Hello from ReSec demo" }));
});

server.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});

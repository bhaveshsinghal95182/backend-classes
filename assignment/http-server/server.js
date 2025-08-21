const http = require("http");
const fs = require("fs");
const path = require("path");

const PORT = 3000;
const LOG_FILE = path.join(__dirname, "requests.txt");

const server = http.createServer((req, res) => {
  const { method, url, headers } = req;
  const logEntry = `${new Date().toISOString()} | ${method} ${url} | ${JSON.stringify(
    headers
  )}\n`;
  fs.appendFile(LOG_FILE, logEntry, (err) => {
    if (err) {
      console.error("Failed to log request:", err);
    }
  });

  res.writeHead(200, { "Content-Type": "text/plain" });
  res.end(`Received a ${method} request for ${url}\n`);
});

server.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}/`);
});

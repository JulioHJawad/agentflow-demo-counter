import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { extname } from "node:path";

const files = new Map([
  ["/", "index.html"],
  ["/index.html", "index.html"],
  ["/styles.css", "styles.css"],
  ["/app.js", "app.js"],
  ["/counter.js", "counter.js"]
]);

const contentTypes = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8"
};

const port = Number(process.env.PORT || 4180);
if (!Number.isInteger(port) || port < 1 || port > 65535) {
  throw new Error("PORT must be an integer between 1 and 65535.");
}

const server = createServer(async (request, response) => {
  if (request.method !== "GET") {
    response.writeHead(405, { Allow: "GET" });
    response.end("Method not allowed");
    return;
  }

  const pathname = new URL(request.url, "http://127.0.0.1").pathname;
  const fileName = files.get(pathname);
  if (!fileName) {
    response.writeHead(404);
    response.end("Not found");
    return;
  }

  try {
    const contents = await readFile(new URL(fileName, import.meta.url));
    response.writeHead(200, { "Content-Type": contentTypes[extname(fileName)] });
    response.end(contents);
  } catch {
    response.writeHead(500);
    response.end("Unable to read the requested file");
  }
});

server.listen(port, "127.0.0.1", () => {
  console.log(`Counter App running at http://127.0.0.1:${port}`);
});

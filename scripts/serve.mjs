import { createServer } from "node:http";
import { readFile, stat } from "node:fs/promises";
import { extname, join, normalize } from "node:path";

const root = join(process.cwd(), "dist");
const types = { ".html":"text/html; charset=utf-8", ".js":"text/javascript; charset=utf-8", ".css":"text/css; charset=utf-8", ".json":"application/json; charset=utf-8" };
await stat(root).catch(() => { throw new Error("Run npm run build before npm start"); });

createServer(async (request, response) => {
  const pathname = new URL(request.url, "http://localhost").pathname;
  const relative = normalize(pathname === "/" ? "index.html" : pathname.slice(1));
  if (relative.startsWith("..")) { response.writeHead(400).end("Bad request"); return; }
  try {
    const file = await readFile(join(root, relative));
    response.writeHead(200, { "Content-Type": types[extname(relative)] || "application/octet-stream" }).end(file);
  } catch { response.writeHead(404).end("Not found"); }
}).listen(4173, "127.0.0.1", () => console.log("Pilot available at http://localhost:4173"));


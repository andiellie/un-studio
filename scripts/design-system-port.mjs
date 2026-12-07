// Opens the design system on its own port: http://localhost:4001
// Forwards to the running `npm run dev` (port 3000); "/" shows /design-system.
// Run: node scripts/design-system-port.mjs
import { createServer, request } from "node:http";

const TARGET = { host: "localhost", port: 3000 };
const PORT = 4001;

createServer((req, res) => {
  const path = req.url === "/" ? "/design-system" : req.url;
  const upstream = request(
    { ...TARGET, path, method: req.method, headers: { ...req.headers, host: `localhost:${TARGET.port}` } },
    (up) => {
      res.writeHead(up.statusCode ?? 502, up.headers);
      up.pipe(res);
    },
  );
  upstream.on("error", () => {
    res.writeHead(502, { "Content-Type": "text/plain; charset=utf-8" });
    res.end("Start the site first: npm run dev (port 3000)");
  });
  req.pipe(upstream);
}).listen(PORT, () => console.log(`Design system: http://localhost:${PORT}`));

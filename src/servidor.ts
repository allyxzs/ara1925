import { createServer } from "node:http";
import { analyze, demoResult } from "./core.ts";
import { pageHTML } from "./pagina.ts";

export const PORT = 19250;
export const ENDPOINT = "/api/explore";

function send(res: any, status: number, body: string, type: string): void {
  res.writeHead(status, { "content-type": type });
  res.end(body);
}

export function makeServer(): any {
  return createServer((req: any, res: any) => {
    const url = (req.url || "/").split("?")[0];
    if (req.method === "GET" && url === "/") return send(res, 200, pageHTML, "text/html; charset=utf-8");
    if (req.method === "GET" && url === "/api/health")
      return send(res, 200, JSON.stringify({ ok: true, agente: "ara1925", porta: PORT }), "application/json");
    if (req.method === "GET" && url === "/api/demo")
      return send(res, 200, JSON.stringify(demoResult()), "application/json");
    if (req.method === "POST" && url === ENDPOINT) {
      let data = "";
      req.on("data", (c: any) => { data += c; if (data.length > 100000) req.destroy(); });
      req.on("end", () => {
        try {
          const input = JSON.parse(data || "{}");
          send(res, 200, JSON.stringify(analyze(input)), "application/json");
        } catch (e: any) {
          send(res, 400, JSON.stringify({ error: String(e && e.message || e) }), "application/json");
        }
      });
      return;
    }
    send(res, 404, JSON.stringify({ error: "not found" }), "application/json");
  });
}

export function serve(port: number = PORT): any {
  const s = makeServer();
  s.listen(port, "127.0.0.1", () => console.log("ARA 1925 at http://127.0.0.1:" + port));
  return s;
}

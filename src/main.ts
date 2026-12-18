import { readFileSync, writeFileSync } from "node:fs";
import { analyze, demoResult } from "./core.ts";
import { graficoSVG } from "./grafico.ts";
import { serve, PORT } from "./servidor.ts";

const args = process.argv.slice(2);
const cmd = args[0] || "demo";
if (cmd === "--version" || cmd === "version") console.log("ara1925 1.0.0");
else if (cmd === "demo") console.log(JSON.stringify(demoResult(), null, 2));
else if (cmd === "explore") {
  const file = args[1];
  if (!file) { console.error("usage: ara1925 explore <file.json>"); process.exit(2); }
  console.log(JSON.stringify(analyze(JSON.parse(readFileSync(file, "utf8"))), null, 2));
} else if (cmd === "grafico") {
  const out = args[1] || "assets/grafico.svg";
  writeFileSync(out, graficoSVG());
  console.log("grafico -> " + out);
} else if (cmd === "serve") serve(args[1] ? Number(args[1]) : PORT);
else { console.error("commands: demo | explore <file.json> | grafico [out] | serve [port] | --version"); process.exit(2); }

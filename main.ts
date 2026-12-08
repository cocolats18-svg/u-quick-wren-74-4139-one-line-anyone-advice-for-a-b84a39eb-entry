import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Put one small thing right tonight — a drawer, a desk, a promise — and let that tidy corner prove you can start again.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, line, "utf8");

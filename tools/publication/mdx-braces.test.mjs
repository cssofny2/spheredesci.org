import assert from "node:assert/strict";
import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";

// Guard against the 2026-12-21 Cloudflare build failure (PR #145): TeX-style
// subscripts in MDX prose (R_{fluid(omega), bare frac{...}) are parsed by MDX
// as JavaScript expressions and acorn fails in tools/build-publication.mjs.
// TeX is allowed only inside <Equation latex="..." />; prose uses plain
// subscripts (R_fluid(omega)). content/whitepaper.mdx is excluded: it is
// built by tools/build-whitepaper.mjs and uses $...$ math spans.
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const DIRS = ["content/research", "content/knowledge", "content/glossary"];

test("publication MDX has no TeX subscripts or bare frac outside Equation", async () => {
  const violations = [];
  for (const dir of DIRS) {
    for (const name of await readdir(path.join(ROOT, dir))) {
      if (!name.endsWith(".mdx")) continue;
      const rel = `${dir}/${name}`;
      const lines = (await readFile(path.join(ROOT, rel), "utf8")).split("\n");
      let inFence = false;
      lines.forEach((line, i) => {
        if (line.trimStart().startsWith("```")) inFence = !inFence;
        if (inFence) return;
        const prose = line.replace(/<Equation\b[^>]*>/g, "");
        if (prose.includes("_{") || /(?<!\\)\bfrac\{/.test(prose)) {
          violations.push(`${rel}:${i + 1}: ${line.trim().slice(0, 160)}`);
        }
      });
    }
  }
  assert.deepEqual(
    violations,
    [],
    "Use plain subscripts in prose (R_fluid) and TeX only inside <Equation latex=... />:\n" +
      violations.join("\n"),
  );
});

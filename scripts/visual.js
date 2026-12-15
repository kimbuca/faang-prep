// Usage: npm run visual -- 253   → prints the path of the problem's visual.html
const fs = require("node:fs");
const path = require("node:path");
const { ROOT, allProblems } = require("./_problems");

const query = (process.argv[2] || "").toLowerCase();
const withVisual = allProblems().filter((p) => fs.existsSync(path.join(ROOT, p.dir, "visual.html")));
const matches = query
  ? withVisual.filter((p) => String(p.id) === query || p.dir.toLowerCase().includes(query))
  : withVisual;

if (matches.length === 0) {
  console.error(query ? `No visual.html for "${query}".` : "No problem has a visual.html yet.");
  process.exit(1);
}
for (const p of matches) {
  const file = path.join("problems", p.dir, "visual.html");
  console.log(`LC ${p.id} ${p.title}: ${file}`);
}
console.log("\nOpen it from the repo root with: open <path>   (macOS)");

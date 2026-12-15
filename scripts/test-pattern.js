// Usage: npm run test:pattern -- bfs
const { spawnSync } = require("node:child_process");
const path = require("node:path");
const { ROOT, allProblems } = require("./_problems");

const query = (process.argv[2] || "").toLowerCase();
if (!query) {
  console.error("Usage: npm run test:pattern -- <pattern, e.g. bfs | intervals | topological>");
  process.exit(1);
}

const matches = allProblems().filter((p) =>
  p.patterns.some((t) => t.toLowerCase().includes(query))
);
if (matches.length === 0) {
  console.error(`No problem has a pattern matching "${query}". Try: npm run list`);
  process.exit(1);
}
const files = matches.map((p) => path.join(ROOT, p.dir, "solution.test.js"));
const res = spawnSync(process.execPath, ["--test", ...files], { stdio: "inherit" });
process.exit(res.status ?? 1);

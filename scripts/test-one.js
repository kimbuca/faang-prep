// Usage: npm run test:one -- 994        (by LeetCode number)
//        npm run test:one -- rotting    (by part of the folder name)
const { spawnSync } = require("node:child_process");
const path = require("node:path");
const { ROOT, allProblems } = require("./_problems");

const query = (process.argv[2] || "").toLowerCase();
if (!query) {
  console.error("Usage: npm run test:one -- <leetcode number | name>");
  process.exit(1);
}

const matches = allProblems().filter(
  (p) => String(p.id) === query || p.dir.toLowerCase().includes(query)
);

if (matches.length === 0) {
  console.error(`No problem matches "${query}". Try: npm run list`);
  process.exit(1);
}

const files = matches.map((p) => path.join(ROOT, p.dir, "solution.test.js"));
const res = spawnSync(process.execPath, ["--test", ...files], { stdio: "inherit" });
process.exit(res.status ?? 1);

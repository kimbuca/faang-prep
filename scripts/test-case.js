// Usage: npm run test:case -- 1101 "unsorted"        (tests whose name contains "unsorted")
//        npm run test:case -- 1101 "DFS: example 1"   (one exact test)
//        npm run test:case -- 1101 DFS                (only the DFS version's tests)
// Matching is case-insensitive and by part of the test name.
const { spawnSync } = require("node:child_process");
const path = require("node:path");
const { ROOT, allProblems } = require("./_problems");

const [queryArg, ...rest] = process.argv.slice(2);
const query = (queryArg || "").toLowerCase();
const name = rest.join(" ");
if (!query || !name) {
  console.error('Usage: npm run test:case -- <leetcode number | name> "<part of the test name>"');
  process.exit(1);
}

const matches = allProblems().filter(
  (p) => String(p.id) === query || p.dir.toLowerCase().includes(query)
);
if (matches.length === 0) {
  console.error(`No problem matches "${query}". Try: npm run list`);
  process.exit(1);
}

const escaped = name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const files = matches.map((p) => path.join(ROOT, p.dir, "solution.test.js"));
const res = spawnSync(
  process.execPath,
  ["--test", `--test-name-pattern=/${escaped}/i`, ...files],
  { stdio: "inherit" }
);
process.exit(res.status ?? 1);

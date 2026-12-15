// Usage: npm run list
const { allProblems } = require("./_problems");

const rows = allProblems();
if (rows.length === 0) {
  console.log("No problems yet. Add one with: npm run new -- <number> <slug> \"<pattern>\"");
  process.exit(0);
}
console.table(
  rows.map((p) => ({
    LC: p.id,
    problem: p.title,
    patterns: p.patterns.join(", "),
    status: p.status,
    verdict: p.verdict || "",
    solved: p.solvedOn || "",
  }))
);

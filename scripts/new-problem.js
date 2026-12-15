// Usage: npm run new -- 253 meeting-rooms-ii "intervals, heap"
const fs = require("node:fs");
const path = require("node:path");
const { ROOT } = require("./_problems");

const [idArg, slug, ...rest] = process.argv.slice(2);
const patternsArg = rest.join(" ");
const id = Number(idArg);
if (!id || !slug) {
  console.error('Usage: npm run new -- <leetcode number> <slug> "<pattern, pattern>"');
  process.exit(1);
}

const dir = path.join(ROOT, `${String(id).padStart(4, "0")}-${slug}`);
if (fs.existsSync(dir)) {
  console.error(`Already exists: ${path.relative(process.cwd(), dir)}`);
  process.exit(1);
}
fs.mkdirSync(dir, { recursive: true });

const title = slug
  .split("-")
  .map((w, i) => (i > 0 && ["of", "a", "an", "the", "in", "on", "with", "and", "to"].includes(w) ? w : w.charAt(0).toUpperCase() + w.slice(1)))
  .join(" ");
const fnName = slug.replace(/-([a-z0-9])/g, (_, c) => c.toUpperCase());

fs.writeFileSync(
  path.join(dir, "meta.json"),
  JSON.stringify(
    {
      id,
      title,
      slug,
      link: `https://leetcode.com/problems/${slug}/`,
      patterns: patternsArg.split(",").map((s) => s.trim()).filter(Boolean),
      status: "todo",
      verdict: null,
      solvedOn: null,
      obsidianNote: null,
    },
    null,
    2
  ) + "\n"
);

fs.writeFileSync(
  path.join(dir, "solution.js"),
  `/**
 * LC ${id} ${title}
 * ${`https://leetcode.com/problems/${slug}/`}
 *
 * Pattern:
 * Time:
 * Space:
 */
function ${fnName}(input) {
  // TODO
}

module.exports = { ${fnName} };
`
);

fs.writeFileSync(
  path.join(dir, "solution.test.js"),
  `const { test } = require("node:test");
const assert = require("node:assert/strict");
const { ${fnName} } = require("./solution");

const cases = [
  // { name: "example 1", input: ..., expected: ... },
];

for (const { name, input, expected } of cases) {
  test(name, () => {
    assert.deepEqual(${fnName}(structuredClone(input)), expected);
  });
}
`
);

fs.writeFileSync(
  path.join(dir, "README.md"),
  `# LC ${id} — ${title}

[LeetCode](https://leetcode.com/problems/${slug}/)

## Pattern

## Key insights

## Complexity
- Time:
- Space:
`
);

console.log(`Created ${path.relative(process.cwd(), dir)}`);
console.log(`Run its tests with: npm run test:one -- ${id}`);

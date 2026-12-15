const { test } = require("node:test");
const assert = require("node:assert/strict");
const { countComponents, countComponentsUF } = require("./solution");

const cases = [
  { name: "example 1", n: 5, edges: [[0, 1], [1, 2], [3, 4]], expected: 2 },
  { name: "example 2: one chain", n: 5, edges: [[0, 1], [1, 2], [2, 3], [3, 4]], expected: 1 },
  { name: "isolated computer with no cables", n: 6, edges: [[0, 1], [1, 2], [3, 4]], expected: 3 },
  { name: "no cables at all", n: 4, edges: [], expected: 4 },
  { name: "single computer", n: 1, edges: [], expected: 1 },
  { name: "edge order reversed (needs both directions)", n: 3, edges: [[2, 0], [2, 1]], expected: 1 },
  { name: "duplicate cable", n: 3, edges: [[0, 1], [0, 1]], expected: 2 },
  { name: "cycle", n: 4, edges: [[0, 1], [1, 2], [2, 0]], expected: 2 },
];

for (const { name, n, edges, expected } of cases) {
  test(`DFS: ${name}`, () => assert.equal(countComponents(n, structuredClone(edges)), expected));
}
// for (const { name, n, edges, expected } of cases) {
//   test(`Union-Find (bonus): ${name}`, { todo: countComponentsUF(1, []) === undefined ? "bonus not written yet" : false }, () =>
//     assert.equal(countComponentsUF(n, structuredClone(edges)), expected)
//   );
// }

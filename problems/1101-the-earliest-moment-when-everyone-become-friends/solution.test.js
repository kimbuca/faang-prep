const { test } = require("node:test");
const assert = require("node:assert/strict");
const { earliestAcqDFS, earliestAcqUF } = require("./solution");

const cases = [
  { name: "example 1", logs: [[20190101,0,1],[20190104,3,4],[20190107,2,3],[20190211,1,5],[20190224,2,4],[20190301,0,3],[20190312,1,2],[20190322,4,5]], n: 6, expected: 20190301 },
  { name: "example 2", logs: [[0,2,0],[1,0,1],[3,0,3],[4,1,2],[7,3,1]], n: 4, expected: 3 },
  { name: "small example from the session", logs: [[20190101,0,1],[20190104,3,2],[20190107,1,3],[20190211,1,2]], n: 4, expected: 20190107 },
  { name: "unsorted logs (must sort by timestamp)", logs: [[20190107,1,3],[20190211,1,2],[20190101,0,1],[20190104,3,2]], n: 4, expected: 20190107 },
  { name: "never all connected → -1", logs: [[1,0,1],[2,2,3]], n: 4, expected: -1 },
  { name: "repeated friendship doesn't count twice", logs: [[1,0,1],[2,1,0],[3,0,1],[4,1,2]], n: 3, expected: 4 },
  { name: "two people", logs: [[5,0,1]], n: 2, expected: 5 },
  { name: "large: chain of 2,000 people, shuffled", n: 2000,
    logs: Array.from({ length: 1999 }, (_, i) => [i + 1, i, i + 1]).sort((a, b) => ((a[0] * 7919) % 1999) - ((b[0] * 7919) % 1999)),
    expected: 1999 },
];
for (const [label, fn] of [["DFS", earliestAcqDFS], ["Union-Find", earliestAcqUF]]) {
  for (const { name, logs, n, expected } of cases) {
    test(`${label}: ${name}`, () => assert.equal(fn(structuredClone(logs), n), expected));
  }
}

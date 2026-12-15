const { test } = require("node:test");
const assert = require("node:assert/strict");
const { orangesRotting } = require("./solution");

const cases = [
  { name: "example 1", grid: [[2, 1, 1], [1, 1, 0], [0, 1, 1]], expected: 4 },
  { name: "unreachable orange", grid: [[2, 1, 1], [0, 1, 1], [1, 0, 1]], expected: -1 },
  { name: "no fresh at all", grid: [[0, 2]], expected: 0 },
  { name: "nothing in the grid", grid: [[0]], expected: 0 },
  { name: "fresh but no rotten", grid: [[1]], expected: -1 },
  { name: "the 1/2 swap trap", grid: [[2, 1]], expected: 1 },
  { name: "cut-off group of fresh oranges", grid: [[2, 1, 0, 0], [0, 0, 0, 0], [0, 0, 1, 1]], expected: -1 },
  { name: "two sources spread at once", grid: [[2, 1, 1, 1, 2]], expected: 2 },
];

for (const { name, grid, expected } of cases) {
  test(name, () => {
    assert.equal(orangesRotting(structuredClone(grid)), expected);
  });
}

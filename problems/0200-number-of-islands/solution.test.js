const { test } = require("node:test");
const assert = require("node:assert/strict");
const { numIslands, numIslandsBFS } = require("./solution");

const cases = [
  {
    name: "one big island",
    grid: [
      ["1", "1", "1", "1", "0"],
      ["1", "1", "0", "1", "0"],
      ["1", "1", "0", "0", "0"],
      ["0", "0", "0", "0", "0"],
    ],
    expected: 1,
  },
  {
    name: "three islands",
    grid: [
      ["1", "1", "0", "0", "0"],
      ["1", "1", "0", "0", "0"],
      ["0", "0", "1", "0", "0"],
      ["0", "0", "0", "1", "1"],
    ],
    expected: 3,
  },
  { name: "all water", grid: [["0", "0"], ["0", "0"]], expected: 0 },
  { name: "single land cell", grid: [["1"]], expected: 1 },
  { name: "diagonals don't connect", grid: [["1", "0"], ["0", "1"]], expected: 2 },
];

for (const fn of [numIslands, numIslandsBFS]) {
  for (const { name, grid, expected } of cases) {
    test(`${fn.name}: ${name}`, () => {
      assert.equal(fn(structuredClone(grid)), expected);
    });
  }
}

test("numIslandsBFS: large all-land grid (no stack overflow)", () => {
  const big = Array.from({ length: 300 }, () => Array(300).fill("1"));
  assert.equal(numIslandsBFS(big), 1);
});

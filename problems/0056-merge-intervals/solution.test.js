const { test } = require("node:test");
const assert = require("node:assert/strict");
const { merge } = require("./solution");

const cases = [
  { name: "example 1", input: [[1, 3], [2, 6], [8, 10], [15, 18]], expected: [[1, 6], [8, 10], [15, 18]] },
  { name: "touching intervals merge", input: [[1, 4], [4, 5]], expected: [[1, 5]] },
  { name: "unsorted input", input: [[8, 10], [1, 3], [15, 18], [2, 6]], expected: [[1, 6], [8, 10], [15, 18]] },
  { name: "contained intervals (Math.max trap)", input: [[1, 10], [2, 3], [4, 5]], expected: [[1, 10]] },
  { name: "last interval is pushed", input: [[1, 3], [5, 10], [6, 7]], expected: [[1, 3], [5, 10]] },
  { name: "single interval", input: [[1, 2]], expected: [[1, 2]] },
  { name: "empty input", input: [], expected: [] },
  { name: "zero-length interval", input: [[0, 0]], expected: [[0, 0]] },
  { name: "numeric sort, not string sort", input: [[10, 11], [2, 3]], expected: [[2, 3], [10, 11]] },
];

for (const { name, input, expected } of cases) {
  test(name, () => {
    assert.deepEqual(merge(structuredClone(input)), expected);
  });
}

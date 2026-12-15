const { test } = require("node:test");
const assert = require("node:assert/strict");
const { insert } = require("./solution");

const cases = [
  { name: "example 2 (recap example)", busy: [[1, 2], [3, 5], [6, 7], [8, 10], [12, 16]], ev: [4, 8], expected: [[1, 2], [3, 10], [12, 16]] },
  { name: "example 1", busy: [[1, 3], [6, 9]], ev: [2, 5], expected: [[1, 5], [6, 9]] },
  { name: "empty list", busy: [], ev: [5, 7], expected: [[5, 7]] },
  { name: "no overlap, goes in the middle", busy: [[1, 2], [8, 10]], ev: [4, 5], expected: [[1, 2], [4, 5], [8, 10]] },
  { name: "goes at the beginning", busy: [[3, 5], [6, 9]], ev: [0, 1], expected: [[0, 1], [3, 5], [6, 9]] },
  { name: "goes at the end", busy: [[1, 2], [3, 5]], ev: [6, 8], expected: [[1, 2], [3, 5], [6, 8]] },
  { name: "touching merges (>= trap)", busy: [[1, 2], [8, 10]], ev: [2, 8], expected: [[1, 10]] },
  { name: "swallows everything", busy: [[1, 2], [3, 4], [5, 6]], ev: [0, 10], expected: [[0, 10]] },
  { name: "contained in an existing block (Math.max trap)", busy: [[1, 10]], ev: [3, 4], expected: [[1, 10]] },
  { name: "same start as an existing block", busy: [[1, 5]], ev: [1, 7], expected: [[1, 7]] },
];

for (const { name, busy, ev, expected } of cases) {
  test(name, () => {
    assert.deepEqual(insert(structuredClone(busy), structuredClone(ev)), expected);
  });
}

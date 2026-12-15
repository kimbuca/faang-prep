const { test } = require("node:test");
const assert = require("node:assert/strict");
const { canFinish } = require("./solution");

const cases = [
  { name: "simple chain", n: 2, prereqs: [[1, 0]], expected: true },
  { name: "two-course cycle", n: 2, prereqs: [[1, 0], [0, 1]], expected: false },
  { name: "no prerequisites", n: 3, prereqs: [], expected: true },
  { name: "single course", n: 1, prereqs: [], expected: true },
  { name: "self-loop", n: 1, prereqs: [[0, 0]], expected: false },
  { name: "diamond (course with 2 prereqs)", n: 4, prereqs: [[1, 0], [2, 0], [3, 1], [3, 2]], expected: true },
  { name: "longer chain", n: 4, prereqs: [[1, 0], [2, 1], [3, 2]], expected: true },
  { name: "cycle not touching course 0", n: 4, prereqs: [[1, 0], [2, 3], [3, 2]], expected: false },
];

for (const { name, n, prereqs, expected } of cases) {
  test(name, () => {
    assert.equal(canFinish(n, structuredClone(prereqs)), expected);
  });
}

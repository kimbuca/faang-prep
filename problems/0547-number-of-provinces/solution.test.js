const { test } = require("node:test");
const assert = require("node:assert/strict");
const { findCircleNum } = require("./solution");

const cases = [
  { name: "example 1", m: [[1, 1, 0], [1, 1, 0], [0, 0, 1]], expected: 2 },
  { name: "identity: nobody connected", m: [[1, 0, 0], [0, 1, 0], [0, 0, 1]], expected: 3 },
  { name: "connected only through city 2 (one-way edge trap)", m: [[1, 0, 1], [0, 1, 1], [1, 1, 1]], expected: 1 },
  { name: "single city", m: [[1]], expected: 1 },
  { name: "everyone connected", m: [[1, 1, 1], [1, 1, 1], [1, 1, 1]], expected: 1 },
  { name: "chain 0-1-2-3", m: [[1, 1, 0, 0], [1, 1, 1, 0], [0, 1, 1, 1], [0, 0, 1, 1]], expected: 1 },
  { name: "two pairs", m: [[1, 0, 0, 1], [0, 1, 1, 0], [0, 1, 1, 0], [1, 0, 0, 1]], expected: 2 },
];

for (const { name, m, expected } of cases) {
  test(name, () => {
    assert.equal(findCircleNum(structuredClone(m)), expected);
  });
}

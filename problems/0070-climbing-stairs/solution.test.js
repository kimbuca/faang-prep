const { test } = require("node:test");
const assert = require("node:assert/strict");
const { climbStairs } = require("./solution");

const cases = [
  { name: "n = 1", n: 1, expected: 1 },
  { name: "n = 2", n: 2, expected: 2 },
  { name: "n = 3", n: 3, expected: 3 },
  { name: "n = 4 (whiteboard)", n: 4, expected: 5 },
  { name: "n = 5", n: 5, expected: 8 },
  { name: "n = 45 (max, plain recursion would time out)", n: 45, expected: 1836311903 },
];
for (const { name, n, expected } of cases) {
  test(name, () => assert.equal(climbStairs(n), expected));
}

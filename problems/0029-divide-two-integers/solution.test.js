const { test } = require("node:test");
const assert = require("node:assert/strict");
const { divide } = require("./solution");

const MAX = 2147483647, MIN = -2147483648;
const cases = [
  { name: "example 1", a: 10, b: 3, expected: 3 },
  { name: "example 2 (negative divisor)", a: 7, b: -3, expected: -2 },
  { name: "both negative", a: -7, b: -3, expected: 2 },
  { name: "dividend 0", a: 0, b: 5, expected: 0 },
  { name: "exact division", a: 100, b: 10, expected: 10 },
  { name: "divisor 1 (brute force is too slow here)", a: MAX, b: 1, expected: MAX },
  { name: "divisor -1", a: MAX, b: -1, expected: -MAX },
  { name: "overflow: MIN / -1 clamps to MAX", a: MIN, b: -1, expected: MAX },
  { name: "MIN / 1", a: MIN, b: 1, expected: MIN },
  { name: "MIN / 2", a: MIN, b: 2, expected: -1073741824 },
  { name: "|dividend| < |divisor|", a: 1, b: 2, expected: 0 },
];
for (const { name, a, b, expected } of cases) {
  test(name, () => assert.equal(divide(a, b), expected));
}

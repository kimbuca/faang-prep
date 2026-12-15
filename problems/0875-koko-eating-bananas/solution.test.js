const { test } = require("node:test");
const assert = require("node:assert/strict");
const { minEatingSpeed } = require("./solution");

const cases = [
  { name: "example 1", piles: [3, 6, 7, 11], h: 8, expected: 4 },
  { name: "example 2: h equals number of piles", piles: [30, 11, 23, 4, 20], h: 5, expected: 30 },
  { name: "example 3", piles: [30, 11, 23, 4, 20], h: 6, expected: 23 },
  { name: "single pile, plenty of time", piles: [10], h: 10, expected: 1 },
  { name: "single pile, one hour", piles: [10], h: 1, expected: 10 },
  { name: "huge pile (needs a big upper bound)", piles: [1000000000], h: 2, expected: 500000000 },
];
for (const { name, piles, h, expected } of cases) {
  test(name, () => assert.equal(minEatingSpeed(structuredClone(piles), h), expected));
}

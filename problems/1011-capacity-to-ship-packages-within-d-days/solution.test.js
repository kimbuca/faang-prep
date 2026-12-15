const { test } = require("node:test");
const assert = require("node:assert/strict");
const { shipWithinDays, canFinish } = require("./solution");

const cases = [
  { name: "example 1", weights: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10], days: 5, expected: 15 },
  { name: "example 2", weights: [3, 2, 2, 4, 1, 4], days: 3, expected: 6 },
  { name: "example 3", weights: [1, 2, 3, 1, 1], days: 4, expected: 3 },
  { name: "one day → sum", weights: [1, 2, 3, 4], days: 1, expected: 10 },
  { name: "days = n → max weight", weights: [5, 1, 9, 2], days: 4, expected: 9 },
  { name: "single package", weights: [7], days: 1, expected: 7 },
  { name: "finishing in fewer days is fine (trap: === days)", weights: [10, 10, 10], days: 3, expected: 10 },
  { name: "large: 50,000 packages of 500, 10 days", weights: Array.from({ length: 50000 }, () => 500), days: 10, expected: 2500000 },
];
for (const { name, weights, days, expected } of cases) {
  test(name, () => assert.equal(shipWithinDays(structuredClone(weights), days), expected));
}

test("canFinish: reset to the package that didn't fit (trap: acc − capacity)", () => {
  // capacity 15: [1..5] [6,7] [8] [9] [10] → 5 days
  assert.equal(canFinish(15, [1, 2, 3, 4, 5, 6, 7, 8, 9, 10], 5), true);
  assert.equal(canFinish(14, [1, 2, 3, 4, 5, 6, 7, 8, 9, 10], 5), false);
});

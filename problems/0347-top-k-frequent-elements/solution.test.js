const { test } = require("node:test");
const assert = require("node:assert/strict");
const { topKFrequent } = require("./solution");

const sorted = (a) => [...(a ?? [])].sort((x, y) => x - y);
const cases = [
  { name: "example 1", nums: [1, 1, 1, 2, 2, 3], k: 2, expected: [1, 2] },
  { name: "single element", nums: [1], k: 1, expected: [1] },
  { name: "negative numbers", nums: [-1, -1, 4, 4, 4, 7], k: 2, expected: [-1, 4] },
  { name: "k equals number of distinct values", nums: [5, 6, 7, 5], k: 3, expected: [5, 6, 7] },
  { name: "numbers that sort differently as strings", nums: [10, 10, 10, 9, 9, 100], k: 2, expected: [9, 10] },
];
for (const { name, nums, k, expected } of cases) {
  test(name, () => assert.deepEqual(sorted(topKFrequent(structuredClone(nums), k)), sorted(expected)));
}
test("large input stays fast", () => {
  const nums = [];
  for (let i = 0; i < 100000; i++) nums.push(i % 1000);
  for (let i = 0; i < 5000; i++) nums.push(-7);
  assert.deepEqual(topKFrequent(nums, 1), [-7]);
});

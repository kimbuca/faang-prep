const { test } = require("node:test");
const assert = require("node:assert/strict");
const { productExceptSelf } = require("./solution");

// JS gotcha: 0 * -3 = -0, and strict deepEqual treats -0 !== 0. LeetCode prints both as 0, so normalize.
const norm = (arr) => arr.map((x) => x + 0);

// Brute force O(n²) as a reference for random checks
const brute = (nums) => nums.map((_, i) => nums.reduce((p, v, j) => (j === i ? p : p * v), 1));

const cases = [
  { name: "example 1", nums: [1, 2, 3, 4], expected: [24, 12, 8, 6] },
  { name: "example 2: zero and negatives", nums: [-1, 1, 0, -3, 3], expected: [0, 0, 9, 0, 0] },
  { name: "two elements", nums: [3, 5], expected: [5, 3] },
  { name: "two zeros → all zero", nums: [0, 4, 0, 2], expected: [0, 0, 0, 0] },
  { name: "all negatives", nums: [-1, -2, -3], expected: [6, 3, 2] },
];
for (const { name, nums, expected } of cases) {
  test(name, () => assert.deepEqual(norm(productExceptSelf(structuredClone(nums))), expected));
}

test("random small arrays match brute force", () => {
  for (let t = 0; t < 200; t++) {
    const n = 2 + Math.floor(Math.random() * 8);
    const nums = Array.from({ length: n }, () => Math.floor(Math.random() * 7) - 3);
    assert.deepEqual(norm(productExceptSelf(structuredClone(nums))), norm(brute(nums)));
  }
});

test("large: 100,000 elements runs fast (O(n))", () => {
  const nums = Array.from({ length: 100000 }, (_, i) => (i % 2 ? 1 : -1));
  const out = productExceptSelf(nums);
  assert.equal(out.length, 100000);
});

const { test } = require("node:test");
const assert = require("node:assert/strict");
const { coinChange } = require("./solution");

const cases = [
  { name: "example 1", coins: [1, 2, 5], amount: 11, expected: 3 },
  { name: "example 2: impossible → -1", coins: [2], amount: 3, expected: -1 },
  { name: "example 3: amount 0", coins: [1], amount: 0, expected: 0 },
  { name: "greedy trap: biggest-first gives 3 (4+1+1), best is 2 (3+3)", coins: [1, 3, 4], amount: 6, expected: 2 },
  { name: "unsorted coins", coins: [5, 1, 2], amount: 11, expected: 3 },
  { name: "single coin exact", coins: [7], amount: 21, expected: 3 },
  { name: "large amount", coins: [186, 419, 83, 408], amount: 6249, expected: 20 },
];
for (const { name, coins, amount, expected } of cases) {
  test(name, () => assert.equal(coinChange(structuredClone(coins), amount), expected));
}

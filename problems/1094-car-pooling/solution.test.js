const { test } = require("node:test");
const assert = require("node:assert/strict");
const { carPooling } = require("./solution");

const cases = [
  { name: "example 1", trips: [[2, 1, 5], [3, 3, 7]], capacity: 4, expected: false },
  { name: "example 2", trips: [[2, 1, 5], [3, 3, 7]], capacity: 5, expected: true },
  { name: "drop off before pick up at the same km", trips: [[2, 1, 5], [3, 5, 7]], capacity: 3, expected: true },
  { name: "a group got off in between (the one-max trap)", trips: [[2, 1, 5], [2, 2, 3], [2, 4, 6]], capacity: 4, expected: true },
  { name: "two trips start at the same km (needs +=)", trips: [[2, 1, 5], [3, 1, 4]], capacity: 4, expected: false },
  { name: "single trip over capacity", trips: [[5, 0, 1]], capacity: 4, expected: false },
  { name: "max kilometer 1000", trips: [[1, 999, 1000], [1, 0, 1000]], capacity: 2, expected: true },
  { name: "unsorted input", trips: [[3, 3, 7], [2, 1, 5]], capacity: 4, expected: false },
];
for (const { name, trips, capacity, expected } of cases) {
  test(name, () => assert.equal(carPooling(structuredClone(trips), capacity), expected));
}

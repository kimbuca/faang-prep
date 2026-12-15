const { test } = require("node:test");
const assert = require("node:assert/strict");
const { minMeetingRooms } = require("./solution");

const cases = [
  { name: "example 1", input: [[0, 30], [5, 10], [15, 20]], expected: 2 },
  { name: "no overlap", input: [[7, 10], [2, 4]], expected: 1 },
  { name: "end == start shares a room", input: [[1, 3], [3, 5]], expected: 1 },
  { name: "chain that only needs 2 (overcount trap)", input: [[1, 3], [2, 4], [3, 5], [4, 6]], expected: 2 },
  { name: "room freed by the short meeting", input: [[1, 5], [2, 3], [4, 6]], expected: 2 },
  { name: "all at once", input: [[1, 10], [1, 10], [1, 10]], expected: 3 },
  { name: "unsorted input", input: [[15, 20], [0, 30], [5, 10]], expected: 2 },
  { name: "single meeting", input: [[1, 2]], expected: 1 },
  { name: "empty", input: [], expected: 0 },
];

for (const { name, input, expected } of cases) {
  test(name, () => {
    assert.equal(minMeetingRooms(structuredClone(input)), expected);
  });
}

test("string-sort trap: [[2,3],[10,11]] needs 1 room", () => {
  assert.equal(minMeetingRooms([[2, 3], [10, 11]]), 1);
});

test("NeetCode Solution class with Interval objects", () => {
  const { Solution } = require("./solution");
  const iv = (start, end) => ({ start, end });
  assert.equal(new Solution().minMeetingRooms([iv(0, 30), iv(5, 10), iv(15, 20)]), 2);
  assert.equal(new Solution().minMeetingRooms([iv(2, 3), iv(10, 11)]), 1);
});

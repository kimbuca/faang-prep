/**
 * LC 1094 Car Pooling
 * https://leetcode.com/problems/car-pooling/
 *
 * Pattern: sweep line with a difference array — +passengers where a trip starts, −passengers where it ends,
 *   then walk the kilometers with a running count. Same family as Meeting Rooms II (max overlap), with weights.
 * Time:  O(n + K) — n trips, K = 1001 kilometers. No sort needed.
 * Space: O(K) for the array.
 *
 * Solved in the 2026-12-04 recap (my code).
 */
var carPooling = function (trips, capacity) {
  const times = Array.from({ length: 1001 }, () => 0);

  for (const trip of trips) {
    const [passengers, start, end] = trip;
    times[start] += passengers;
    times[end] -= passengers;
  }

  let currentCapacity = 0;
  for (const time of times) {
    currentCapacity += time;
    if (currentCapacity > capacity) {
      return false;
    }
  }
  return true;
};

module.exports = { carPooling };

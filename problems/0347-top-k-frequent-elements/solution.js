/**
 * LC 347 Top K Frequent Elements
 * https://leetcode.com/problems/top-k-frequent-elements/
 *
 * Pattern: hashmap count + bucket sort by frequency (index = frequency, walk from the end).
 * Time:  O(n) — count O(n), fill buckets O(u), walk buckets O(n). Beats the O(n log n) sort.
 * Space: O(n) for the map and the buckets.
 *
 * Solved 2026-12-04 (my code).
 */
var topKFrequent = function (nums, k) {
  // 1. Count frequencies
  const freq = {};
  for (const num of nums) {
    freq[num] = (freq[num] || 0) + 1;
  }

  // 2. Buckets: index = frequency (+1 so a frequency of n fits)
  const buckets = Array.from({ length: nums.length + 1 }, () => []);
  for (const [key, value] of Object.entries(freq)) {
    buckets[value].push(Number(key)); // object keys are strings → Number()
  }

  // 3. Walk the buckets from the highest frequency until we have k
  const result = [];
  for (let i = buckets.length - 1; i > 0; i--) {
    if (buckets[i].length > 0) {
      result.push(...buckets[i]);
      if (result.length === k) {
        break;
      }
    }
  }
  return result;
};

module.exports = { topKFrequent };

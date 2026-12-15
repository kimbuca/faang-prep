/**
 * LC 875 Koko Eating Bananas
 * https://leetcode.com/problems/koko-eating-bananas/
 *
 * Pattern: binary search on the answer — search over speeds k in [1, max(piles)];
 *   canFinish(k) is ✗✗✗✓✓✓ (monotonic), find the first ✓. floor mid + right = mid / left = mid + 1.
 * Time:  O(n · log M) — ~log2(M) speeds tried, each check is O(n). M = biggest pile.
 * Space: O(1).
 *
 * Solved 2026-12-07 (my code).
 */
function maxPile(piles) {
  let max = 0;
  piles.forEach((p) => (max = Math.max(max, p)));
  return max;
}

function canFinish(piles, k, h) {
  let hours = 0;
  piles.forEach((p) => (hours += Math.ceil(p / k)));
  return hours <= h;
}

var minEatingSpeed = function (piles, h) {
  let left = 1;
  let right = maxPile(piles);
  let mid;

  while (left < right) {
    mid = Math.floor((left + right) / 2);
    if (canFinish(piles, mid, h)) {
      right = mid;
    } else {
      left = mid + 1;
    }
  }
  return left;
};

module.exports = { minEatingSpeed };

/**
 * LC 70 Climbing Stairs
 * https://leetcode.com/problems/climbing-stairs/
 *
 * Pattern: DP 1D (bottom-up). Look at the LAST move: 1 step (from n-1) or 2 steps (from n-2)
 *   → ways(n) = ways(n-1) + ways(n-2), ways(0) = 1 (stay on the ground), ways(1) = 1.
 * Time: O(n) · Space: O(n) (O(1) possible with two variables)
 * Plain recursion without memo is O(2^n) — recomputes the same steps.
 */
var climbStairs = function(n) {

    let ways = [1,1] // intialize for 0 and 1 steps

    for (let i=2; i<=n; i++) {
        ways[i] = ways[i-1] + ways[i-2]
    }

    return ways[n]
};

module.exports = { climbStairs };

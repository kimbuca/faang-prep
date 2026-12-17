/**
 * LC 322 Coin Change
 * https://leetcode.com/problems/coin-change/
 *
 * Pattern: DP 1D (bottom-up), same shape as 70 Climbing Stairs. Look at the LAST coin:
 *   best[a] = min over coins c ≤ a of best[a - c] + 1 (the +1 is that last coin). best[0] = 0.
 *   Unreachable amounts stay Infinity → return -1.
 * Time: O(amount · coins) · Space: O(amount)
 */
var coinChange = function(coins, amount) {

    const best = Array.from({ length: amount + 1}, () => Infinity)

    best[0] = 0; // Initialize for full size amounts

    for (let i=1; i<=amount; i++) {

        // Try with each coin
        for (const coin of coins) { // coins = [1,2,5]

            if (i-coin >= 0) {

                bestChange = best[i-coin] + 1
                best[i] = Math.min(best[i], bestChange)
            }
        }
    }


    return best[amount] === Infinity ? -1 : best[amount];
};

module.exports = { coinChange };

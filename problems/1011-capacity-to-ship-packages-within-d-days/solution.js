/**
 * LC 1011 Capacity To Ship Packages Within D Days
 * https://leetcode.com/problems/capacity-to-ship-packages-within-d-days/
 *
 * Pattern: binary search on the answer (variant of 875 Koko)
 *   left = max(weights) (heaviest package must fit), right = sum(weights) (all in 1 day)
 *   canFinish(capacity) = one greedy pass counting trucks; floor mid, right = mid / left = mid + 1
 * Time: O(n · log S), S = sum(weights)
 * Space: O(1)
 */

function canFinish(capacity, weigths, days) {

    let acc_days = 1;
    let acc_weigth = 0;

    for (const w of weigths) {
        acc_weigth += w

        if (acc_weigth > capacity) {
            acc_days++
            acc_weigth = w
        }
    }

    return acc_days <= days
}


var shipWithinDays = function(weights, days) {

    let left = Math.max(...weights)
    let right = weights.reduce((acc, current) => acc + current, 0);
    let mid;

    while (left < right) {
        mid = Math.floor((left + right)/2)

        if (canFinish(mid, weights, days)) {
            right = mid
        } else {
            left = mid + 1
        }

    }

    return left
};

module.exports = { shipWithinDays, canFinish };

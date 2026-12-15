/**
 * LC 56 Merge Intervals
 * https://leetcode.com/problems/merge-intervals/
 *
 * Pattern: sort by start, then one pass keeping the interval being built.
 * Time:  O(n log n) for the sort + O(n) pass.
 * Space: O(n) for the output.
 */
function merge(intervals) {
  if (intervals.length === 0) return [];

  intervals.sort((a, b) => a[0] - b[0]); // comparator! default sort compares as strings

  let lower = intervals[0][0];
  let upper = intervals[0][1];
  const result = [];

  for (let i = 1; i < intervals.length; i++) {
    if (intervals[i][0] <= upper) {
      upper = Math.max(upper, intervals[i][1]); // contained intervals keep the bigger end
    } else {
      result.push([lower, upper]);
      lower = intervals[i][0];
      upper = intervals[i][1];
    }
  }

  result.push([lower, upper]); // the last interval being built
  return result;
}

module.exports = { merge };

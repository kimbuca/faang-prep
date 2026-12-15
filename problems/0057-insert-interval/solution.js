/**
 * LC 57 Insert Interval
 * https://leetcode.com/problems/insert-interval/
 *
 * Pattern: intervals — merge intervals, but the list is already sorted:
 *   find where newInterval goes, insert it, then one merge pass (no sort).
 * Time:  O(n) — find position O(n) + splice O(n) + merge O(n). (Add + sort + merge would be O(n log n).)
 * Space: O(n) for the result.
 *
 * Solved in the 2026-11-22 morning recap (my code, wrapped in a function).
 */
function insert(busy, newEvent) {
  let indexToInsertNewEvent = 0;

  // insert the segment into the ordered segment list
  for (const [start] of busy) {
    const [newEventStart] = newEvent;
    if (start > newEventStart) {
      break;
    }
    indexToInsertNewEvent++;
  }

  busy.splice(indexToInsertNewEvent, 0, newEvent);

  let upper = busy[0][1];
  let lower = busy[0][0];

  const result = [];

  for (let i = 1; i < busy.length; i++) {
    if (upper >= busy[i][0]) {
      // means merge
      upper = Math.max(upper, busy[i][1]);
    } else {
      // means start new segment
      result.push([lower, upper]);
      upper = busy[i][1];
      lower = busy[i][0];
    }
  }

  result.push([lower, upper]);

  return result;
}

module.exports = { insert };

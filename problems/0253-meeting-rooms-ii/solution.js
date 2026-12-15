/**
 * LC 253 Meeting Rooms II
 * https://leetcode.com/problems/meeting-rooms-ii/  (free version: https://neetcode.io/problems/meeting-schedule-ii)
 *
 * Pattern: intervals → sweep line with two pointers over sorted starts and sorted ends.
 *   starts[i] < ends[j]  → I arrive before anyone leaves → every room is busy → new room
 *   otherwise            → the earliest room already freed up → reuse it (j++)
 * Time:  O(n log n) for the two sorts + O(n) pass.
 * Space: O(n) for the two arrays.
 */
function minMeetingRooms(intervals) {
  // map and sort start and end times — comparator! default sort compares as strings
  const starts = intervals.map((i) => i[0]).sort((a, b) => a - b);
  const ends = intervals.map((i) => i[1]).sort((a, b) => a - b);

  let j = 0;
  let rooms = 0;

  for (const start of starts) {
    if (start < ends[j]) {
      rooms++; // no room has freed up yet
    } else {
      j++; // reuse the room that freed up earliest
    }
  }
  return rooms;
}

/** My NeetCode version (Interval objects with .start / .end). */
class Solution {
  minMeetingRooms(intervals) {
    const starts = intervals.map((i) => i.start).sort((a, b) => a - b);
    const ends = intervals.map((i) => i.end).sort((a, b) => a - b);
    let j = 0;
    let rooms = 0;
    for (const start of starts) {
      if (start < ends[j]) rooms++;
      else j++;
    }
    return rooms;
  }
}

module.exports = { minMeetingRooms, Solution };

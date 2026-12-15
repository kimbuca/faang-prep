/**
 * LC 207 Course Schedule
 * https://leetcode.com/problems/course-schedule/
 *
 * Pattern: topological sort (Kahn's algorithm) — BFS from every course with 0 prerequisites.
 * Time:  O(V + E) — each course enqueued once, each edge relaxed once.
 * Space: O(V + E) for the in-degree array, queue and adjacency list.
 */
function canFinish(numCourses, prerequisites) {
  const degree = new Array(numCourses).fill(0); // DIRECT prerequisites only
  const graph = Array.from({ length: numCourses }, () => []); // pre → courses it unlocks

  for (const [course, pre] of prerequisites) {
    degree[course]++;
    graph[pre].push(course); // push, not concat (concat is O(k²) in a loop)
  }

  const queue = [];
  for (let c = 0; c < numCourses; c++) {
    if (degree[c] === 0) queue.push(c);
  }

  let head = 0;
  let courseTaken = 0;
  while (head < queue.length) {
    const course = queue[head++];
    courseTaken++;
    for (const next of graph[course]) {
      degree[next]--;
      if (degree[next] === 0) queue.push(next); // only when ALL its prereqs are done
    }
  }

  return courseTaken === numCourses; // fewer → there's a cycle
}

module.exports = { canFinish };

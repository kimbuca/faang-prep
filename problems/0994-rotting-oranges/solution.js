/**
 * LC 994 Rotting Oranges
 * https://leetcode.com/problems/rotting-oranges/
 *
 * Pattern: multi-source BFS by levels — every rotten orange starts in the queue, one level = one minute.
 * Time:  O(m·n) — each cell enters the queue at most once, 4 neighbor checks each.
 * Space: O(m·n) for the queue.
 */
function orangesRotting(grid) {
  const rows = grid.length;
  const cols = grid[0].length;
  const queue = [];
  let fresh = 0;

  // Phase 1: scan ONCE — queue the 2s, count the 1s
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (grid[r][c] === 2) queue.push([r, c]);
      else if (grid[r][c] === 1) fresh++;
    }
  }

  // Phase 2: BFS level by level
  const dirs = [[1, 0], [-1, 0], [0, 1], [0, -1]];
  let head = 0;
  let minutes = 0;

  while (head < queue.length && fresh > 0) {
    const levelSize = queue.length - head; // this minute's oranges
    for (let k = 0; k < levelSize; k++) {
      const [r, c] = queue[head++];
      for (const [dr, dc] of dirs) {
        const nr = r + dr;
        const nc = c + dc;
        if (nr >= 0 && nr < rows && nc >= 0 && nc < cols && grid[nr][nc] === 1) {
          grid[nr][nc] = 2; // mark when enqueuing
          fresh--;
          queue.push([nr, nc]);
        }
      }
    }
    minutes++;
  }

  // Whatever is still fresh was unreachable
  return fresh > 0 ? -1 : minutes;
}

module.exports = { orangesRotting };

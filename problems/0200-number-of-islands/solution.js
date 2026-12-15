/**
 * LC 200 Number of Islands
 * https://leetcode.com/problems/number-of-islands/
 *
 * Pattern: grid flood fill (DFS). For each new "1", count it and sink its whole island.
 * Time:  O(m·n) — each cell is visited a constant number of times.
 * Space: O(m·n) worst case for the recursion stack (all land).
 */
function numIslands(grid) {
  let islandNum = 0;

  for (let i = 0; i < grid.length; i++) {
    for (let j = 0; j < grid[0].length; j++) {
      if (grid[i][j] === "1") {
        islandNum++;
        discoverIsland(grid, i, j);
      }
    }
  }
  return islandNum;
}

function discoverIsland(grid, i, j) {
  if (i < 0 || i >= grid.length || j < 0 || j >= grid[0].length) return;
  if (grid[i][j] !== "1") return;

  grid[i][j] = "0"; // sink it so it isn't counted again

  discoverIsland(grid, i - 1, j); // top
  discoverIsland(grid, i + 1, j); // bottom
  discoverIsland(grid, i, j - 1); // left
  discoverIsland(grid, i, j + 1); // right
}

/** Iterative BFS version — no stack overflow on huge grids. */
function numIslandsBFS(grid) {
  const rows = grid.length;
  const cols = grid[0]?.length ?? 0;
  const dirs = [[1, 0], [-1, 0], [0, 1], [0, -1]];
  let count = 0;

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (grid[r][c] !== "1") continue;
      count++;
      grid[r][c] = "0";
      const queue = [[r, c]];
      let head = 0; // O(1) dequeue instead of shift()
      while (head < queue.length) {
        const [cr, cc] = queue[head++];
        for (const [dr, dc] of dirs) {
          const nr = cr + dr;
          const nc = cc + dc;
          if (nr >= 0 && nr < rows && nc >= 0 && nc < cols && grid[nr][nc] === "1") {
            grid[nr][nc] = "0"; // mark when enqueuing
            queue.push([nr, nc]);
          }
        }
      }
    }
  }
  return count;
}

module.exports = { numIslands, numIslandsBFS };

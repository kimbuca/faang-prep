/**
 * LC 547 Number of Provinces
 * https://leetcode.com/problems/number-of-provinces/
 *
 * Pattern: connected components — build an adjacency list, then the same loop as Number of Islands:
 *   for each unvisited city → regions++ and DFS to mark its whole region.
 *   (Union-Find also works: start with n groups, each union of two different leaders → groups--.)
 * Time:  O(n²) — reading the n×n matrix dominates; the DFS is O(V + E).
 * Space: O(n + E) for the adjacency list + visited + recursion stack.
 */
function DFS(city, adjacentList, visitedCities) {
  // 1. mark as visited
  visitedCities[city] = true;

  // 2. go through this city's neighbors (its adjacency list)
  for (const neighborCity of adjacentList[city]) {
    // 3. if I haven't visited it yet, explore from there
    if (!visitedCities[neighborCity]) {
      DFS(neighborCity, adjacentList, visitedCities);
    }
  }
}

function findCircleNum(isConnected) {
  const n = isConnected.length;
  const adjacentList = Array.from({ length: n }, () => []); // NOT Array(n).fill([]) — that shares one array

  // 1. iterate over half of the matrix to build the adjacency list
  for (let i = 0; i < n; i++) {
    for (let j = i + 1; j < n; j++) {
      if (isConnected[i][j] == 1) {
        adjacentList[i].push(j);
        adjacentList[j].push(i); // roads go both ways
      }
    }
  }

  // 2. count regions with DFS (same loop as numIslands)
  let regions = 0;
  const visitedCities = Array.from({ length: n }, () => false);

  for (let i = 0; i < n; i++) {
    if (!visitedCities[i]) {
      regions++;
      DFS(i, adjacentList, visitedCities);
    }
  }
  return regions;
}

module.exports = { findCircleNum };

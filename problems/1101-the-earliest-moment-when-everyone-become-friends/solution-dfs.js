/**
 * LC 1101 — v1, slow: adjacency list + DFS after every friendship
 * Idea: sort → add edge both ways → DFS from 0 → reached all n? return t
 * Time:
 * Space:
 */


function dfs(node, adjacencyList, visited) {
  visited[node] = true

  for (const neighbor of adjacencyList[node]) {
    if (!visited[neighbor]) {
      dfs(neighbor, adjacencyList, visited)
    }
  }
  return;
}

var earliestAcq = function (logs, n) {

  let result;

  logs.sort((a,b) => {
    const [timestampA] = a
    const [timestampB] = b

    return timestampA - timestampB
  })

  const adjacencyList = Array.from({ length: n }, () => [])
  const visited = Array.from({ length: n }, () => false)

  for (const log of logs) {
    const [timestamp, u, v] = log

    adjacencyList[u].push(v)
    adjacencyList[v].push(u)

    // DFS from 0 to see if we can reach all n
    visited.fill(false)
    dfs(0, adjacencyList, visited)

    if (visited.every((v) => v)) {
      result = timestamp
      break;
    }
  }

  if (result === undefined) {
    return -1
  }

  return result
};

module.exports = { earliestAcq };

/**
 * LC 323 Number of Connected Components in an Undirected Graph
 * https://leetcode.com/problems/number-of-connected-components-in-an-undirected-graph/
 *
 * Pattern: Using depth first search 
 * Time: O(n)
 * Space: O(n)
 */

function DFS(n, adjacencyList, visited) {

  visited[n] = true;

  for (const node of adjacencyList[n]) {
    if (!visited[node]) {
      DFS(node, adjacencyList, visited)
    }
  }

}

function countComponents(n, edges) {
  // TODO: DFS version
  const adjacencyList = Array.from({length: n }, () => [])

  // 1. Create the adjacency list from the list of edges
  for (const edge of edges) {
    const [a,b] = edge

    adjacencyList[a].push(b)
    adjacencyList[b].push(a)
  }

  const visited =  Array.from({length: n }, () => false)
  let connectedComponents = 0;

  // 2. Perform DFS on first node
  for (let i=0; i<n; i++) {
    if (!visited[i]) {
      connectedComponents++;
      DFS(i, adjacencyList, visited)
    }
  }

  return connectedComponents;
}

function countComponentsUF(n, edges) {
  // TODO (bonus): Union-Find version
}

module.exports = { countComponents, countComponentsUF };

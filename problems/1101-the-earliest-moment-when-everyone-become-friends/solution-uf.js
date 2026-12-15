/**
 * LC 1101 — v2, fast: Union-Find
 * Idea: sort → union(a, b) → if bosses differed, groups-- → groups === 1? return t
 * Time:
 * Space:
 */
var earliestAcq = function (logs, n) {
  const parent = Array.from({ length: n }, (_, i) => i); // everyone is their own boss

  function find(x) {
    if (parent[x] !== x) parent[x] = find(parent[x]); // walk up + shortcut for next time
    return parent[x];
  }

  // your code
};

module.exports = { earliestAcq };

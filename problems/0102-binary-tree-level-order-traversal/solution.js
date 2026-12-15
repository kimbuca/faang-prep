/**
 * LC 102 Binary Tree Level Order Traversal
 * https://leetcode.com/problems/binary-tree-level-order-traversal/
 *
 * Pattern: BFS by levels with two arrays (current level / next level), no shift().
 * Time: O(n) — each node read once
 * Space: O(w) — w = widest level (up to ~n/2)
 */

// My interview version (2026-12-07): pushes null children, filters them when reading.
var levelOrder = function (root) {
  let current = [];
  let next = [];
  let result = [];
  let currentResult = [];

  current.push(root);

  while (current.length > 0) {
    for (const currentNode of current) {
      if (currentNode) {
        currentResult.push(currentNode.val);
        next.push(currentNode.left);
        next.push(currentNode.right);
      }
    }

    if (currentResult.length > 0) {
      result.push(currentResult);
    }

    current = next;
    next = [];
    currentResult = [];
  }

  return result;
};

// Cleaner version: only real nodes go into next → no extra empty round.
function levelOrderClean(root) {
  if (!root) return [];
  const result = [];
  let current = [root];
  while (current.length > 0) {
    const values = [];
    const next = [];
    for (const node of current) {
      values.push(node.val);
      if (node.left) next.push(node.left);
      if (node.right) next.push(node.right);
    }
    result.push(values);
    current = next;
  }
  return result;
}

module.exports = { levelOrder, levelOrderClean };

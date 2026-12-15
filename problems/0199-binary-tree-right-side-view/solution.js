/**
 * LC 199 Binary Tree Right Side View
 * https://leetcode.com/problems/binary-tree-right-side-view/
 *
 * Pattern: BFS by levels (variant of 102) — current/next arrays, only real children pushed,
 *   visible node = last element of each level.
 * Time: O(n) — each node once
 * Space: O(w) — widest level, O(n) worst case
 */
var rightSideView = function(root) {
    
    if (!root) {
        return []
    }

    let current = []
    let next = []
    const result = [root.val]

    current.push(root);

    while (current.length > 0) {

        for (const node of current) {
            if (node.left) next.push(node.left)
            if (node.right) next.push(node.right)
        }

        if (next.length > 0) {
            result.push(next[next.length - 1].val)
        }

        current = next;
        next = []
    }

    return result
};

// Follow-up (2026-12-14): DFS, right child first; first node seen at each depth is visible.
// Time O(n) · Space O(h) recursion (O(n) for a chain)
var rightSideViewDFS = function (root) {
    const result = [];

    function dfs(node, depth) {
        if (node === null) return;

        if (result[depth] === undefined) {
            result[depth] = node.val;
        }
        dfs(node.right, depth + 1)
        dfs(node.left, depth + 1)
    }

    dfs(root, 0);

    return result;
};

module.exports = { rightSideView, rightSideViewDFS };

/**
 * LC 1101 The Earliest Moment When Everyone Become Friends (LeetCode Premium → practice here)
 * https://leetcode.com/problems/the-earliest-moment-when-everyone-become-friends/
 *
 * Two versions:
 *   solution-dfs.js — v1, adjacency list + DFS after each log
 *   solution-uf.js  — v2, Union-Find
 * Run: npm run test:one -- 1101   (tests both)
 */
module.exports = {
  earliestAcqDFS: require("./solution-dfs").earliestAcq,
  earliestAcqUF: require("./solution-uf").earliestAcq,
};

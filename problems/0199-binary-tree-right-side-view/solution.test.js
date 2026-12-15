const { test } = require("node:test");
const assert = require("node:assert/strict");
const { rightSideView, rightSideViewDFS } = require("./solution");

// Build a tree from LeetCode's level-order array, e.g. [1,2,3,null,5,null,4]
function build(arr) {
  if (!arr.length || arr[0] === null) return null;
  const node = (val) => ({ val, left: null, right: null });
  const root = node(arr[0]);
  const queue = [root];
  let head = 0, i = 1;
  while (i < arr.length) {
    const parent = queue[head++];
    if (arr[i] !== null && arr[i] !== undefined) { parent.left = node(arr[i]); queue.push(parent.left); }
    i++;
    if (i < arr.length && arr[i] !== null) { parent.right = node(arr[i]); queue.push(parent.right); }
    i++;
  }
  return root;
}

const cases = [
  { name: "example 1", tree: [1, 2, 3, null, 5, null, 4], expected: [1, 3, 4] },
  { name: "example 2", tree: [1, null, 3], expected: [1, 3] },
  { name: "empty tree", tree: [], expected: [] },
  { name: "single node", tree: [7], expected: [7] },
  { name: "left branch visible (trap: only going right)", tree: [1, 2, 3, null, 5], expected: [1, 3, 5] },
  { name: "left-only chain", tree: [1, 2, null, 3, null, 4], expected: [1, 2, 3, 4] },
  { name: "deep chain of 100 nodes", tree: [0, ...Array.from({ length: 99 }, (_, k) => [k + 1, null]).flat()].slice(0, -1), expected: Array.from({ length: 100 }, (_, k) => k) },
];
for (const fn of [rightSideView, rightSideViewDFS]) {
  for (const { name, tree, expected } of cases) {
    test(`${fn.name}: ${name}`, () => assert.deepEqual(fn(build(tree)), expected));
  }
}

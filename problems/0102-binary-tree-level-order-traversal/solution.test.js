const { test } = require("node:test");
const assert = require("node:assert/strict");
const { levelOrder, levelOrderClean } = require("./solution");

// Build a tree from LeetCode's level-order array, e.g. [3,9,20,null,null,15,7]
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
  { name: "example 1", tree: [3, 9, 20, null, null, 15, 7], expected: [[3], [9, 20], [15, 7]] },
  { name: "single node", tree: [1], expected: [[1]] },
  { name: "empty tree", tree: [], expected: [] },
  { name: "left-only chain", tree: [1, 2, null, 3], expected: [[1], [2], [3]] },
  { name: "negatives and zero", tree: [0, -1, 5, null, -3], expected: [[0], [-1, 5], [-3]] },
];
for (const fn of [levelOrder, levelOrderClean]) {
  for (const { name, tree, expected } of cases) {
    test(`${fn.name}: ${name}`, () => assert.deepEqual(fn(build(tree)), expected));
  }
}

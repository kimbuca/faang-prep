# LC 323 — Number of Connected Components in an Undirected Graph  ✈️ flight pack · recap 2026-11-23

[LeetCode](https://leetcode.com/problems/number-of-connected-components-in-an-undirected-graph/) (premium) · free version: [NeetCode](https://neetcode.io/problems/count-connected-components)

## Problem (in my own words)
`n` computers labeled `0` to `n-1`. `cables` is a list of `[a, b]` pairs: a cable connects computer `a` and computer `b`. Data travels both ways and through any chain of cables. Return how many separate networks there are.

```
n = 5, cables = [[0,1],[1,2],[3,4]]   →  2      (0─1─2   and   3─4)
n = 5, cables = [[0,1],[1,2],[2,3],[3,4]]   →  1
```

## What I already figured out at the airport
- Pattern: **connected components** (DFS like Number of Provinces, or Union-Find).
- Input is an **edge list**, not an adjacency list → build the adjacency list first, **both directions**.
- Isolated computers (no cables) are their own network → `Array.from({ length: n }, () => [])` so they exist in the list.

## Still to do
1. How do I count the networks with the adjacency list?
2. Time and space complexity in terms of `n` and `E` (number of cables).
3. Write it, then **dry run** `n = 6, cables = [[0,1],[1,2],[3,4]]` (expected 3 — computer 5 is alone).
4. Bonus: solve it a second time with **Union-Find** and export it as `countComponentsUF`.

Run: `npm run test:one -- 323`

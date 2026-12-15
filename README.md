# faang-prep

FAANG interview prep (currently: Google SWE III Front End). One folder per LeetCode problem, with my solution and test cases, organized by pattern. Notes, insights and mock-interview feedback live in Obsidian (`claude/Google Prep/leetcode/`).

Requires Node.js 20+. No dependencies — tests use the built-in `node:test` runner.

## Commands

| Command | What it does |
| --- | --- |
| `npm test` | Run every problem's tests |
| `npm run test:one -- 994` | Run one problem, by LeetCode number or part of its name (`-- rotting`) |
- `npm run test:case -- <id> "<part of test name>"` — run only matching tests (e.g. `npm run test:case -- 1101 "DFS: unsorted"`)
| `npm run test:pattern -- bfs` | Run every problem tagged with a pattern (`bfs`, `intervals`, `topological`…) |
| `npm run list` | Table of all problems: patterns, status, verdict, date solved |
| `npm run new -- 253 meeting-rooms-ii "intervals, heap"` | Scaffold a new problem folder (meta, solution, tests, README) |
| `npm run visual -- 253` | Print the path of a problem's `visual.html` stepper, to open in your browser |

## Structure

```
problems/
  0994-rotting-oranges/
    meta.json          # id, title, link, patterns, status, verdict, solvedOn, obsidianNote
    solution.js        # my solution (CommonJS export) + pattern/complexity header
    solution.test.js   # test cases incl. edge cases and the traps I fell into
    README.md          # short summary + pointer to the Obsidian note
    visual.html        # (optional) interactive step-by-step view — open it in a browser
scripts/               # the npm commands above
```

## Workflow

1. `npm run new -- <number> <slug> "<patterns>"`
2. Write the solution in `solution.js` (as in a Google Doc first — no running).
3. Add cases to `solution.test.js`, including the edge cases from the mock.
4. `npm run test:one -- <number>`
5. Update `meta.json` (`status`, `verdict`, `solvedOn`).

Test inputs are passed through `structuredClone`, so solutions may mutate their input safely.

## Patterns so far

| Pattern | Problems |
| --- | --- |
| Grid DFS/BFS (flood fill) | 200 |
| Multi-source BFS | 994 |
| Topological sort (Kahn) | 207 |
| Connected components (adjacency list + DFS / Union-Find) | 547 |
| Heap / Top-K (bucket sort) | 347 |
| Binary search on the answer | 875 |
| Intervals: sort + merge | 56, 57 |
| Intervals: sweep line / two pointers / difference array | 253, 1094 |

## ✈️ Flight pack (offline)

Problems ready to solve without internet: the README has the full problem (in my own words), `solution.js` is empty, and the tests are written. Solve, then `npm run test:one -- <id>`.

| LC | Problem | Pattern |
| --- | --- | --- |
| 347 | Top K Frequent Elements | heap / bucket sort |
| 875 | Koko Eating Bananas | binary search on the answer |
| 29 | Divide Two Integers | math / doubling (the revenge problem) |
| 238 | Product of Array Except Self | prefix / suffix |
| 323 | Number of Connected Components (recap, started at the airport) | connected components (DFS / Union-Find) |

`npm test` runs everything, so these show as failing until solved. Run single problems with `test:one`.

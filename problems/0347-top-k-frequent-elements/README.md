# LC 347 — Top K Frequent Elements  ✈️ flight pack

[LeetCode](https://leetcode.com/problems/top-k-frequent-elements/)

## Problem (in my own words)
Given an array of integers `nums` and an integer `k`, return the `k` values that appear most often. You can return them in any order. The answer is guaranteed to be unique.

```
nums = [1,1,1,2,2,3], k = 2  →  [1, 2]
nums = [1], k = 1            →  [1]
```

## Write
`topKFrequent(nums, k)` in `solution.js`. Tests sort your output, so any order is fine.

## Think about (before coding)
- What do you need to count first?
- After counting, how do you get the k biggest counts? Sorting works — what's its cost? Can you beat O(n log n)?
- Hint if stuck: a count can never be bigger than `nums.length`…

Run: `npm run test:one -- 347`

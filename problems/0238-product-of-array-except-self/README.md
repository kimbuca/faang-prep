# LC 238 — Product of Array Except Self  ✈️ flight pack

[LeetCode](https://leetcode.com/problems/product-of-array-except-self/)

## Problem (in my own words)
Given `nums`, return an array `answer` where `answer[i]` is the product of every element of `nums` **except** `nums[i]`. Do it in O(n) and **without using division**.

```
nums = [1,2,3,4]       →  [24,12,8,6]
nums = [-1,1,0,-3,3]   →  [0,0,9,0,0]
```

## Write
`productExceptSelf(nums)` in `solution.js`.

## Think about (before coding)
- `answer[i]` = (product of everything to the **left** of i) × (product of everything to the **right** of i).
- Can you build all the "left products" in one pass, and all the "right products" in another?
- Follow-up: can you do it with O(1) extra space (the output array doesn't count)?
- Why does "multiply everything and divide by nums[i]" break? (think about 0)

Run: `npm run test:one -- 238`

# LC 29 — Divide Two Integers  ✈️ flight pack · 🎯 the revenge problem

[LeetCode](https://leetcode.com/problems/divide-two-integers/)

## Problem (in my own words)
Divide `dividend` by `divisor` **without using multiplication, division or the mod operator**. Truncate toward zero (`8.9 → 8`, `-2.7 → -2`). Assume a 32-bit signed integer environment: if the true result is bigger than 2³¹ − 1, return 2³¹ − 1; if smaller than −2³¹, return −2³¹. `divisor` is never 0.

```
dividend = 10, divisor = 3   →  3
dividend = 7,  divisor = -3  →  -2
```

## Write
`divide(dividend, divisor)` in `solution.js`. No `*`, `/` or `%` on the numbers (shifts `<<` and additions are fine). `Math.floor`/`Math.trunc` of a division would be cheating.

## Think about (before coding)
- Brute force: subtract the divisor until you can't. Why is that too slow for 2³¹ / 1?
- Instead of subtracting `divisor` once, can you subtract `divisor`, `2·divisor`, `4·divisor`… (doubling with `+` or `<<`)?
- Handle the sign separately: work with positive numbers, fix the sign at the end.
- The one overflow case: `-2147483648 / -1`.
- JS gotcha: `<<` works on 32-bit ints, so `(1 << 31)` is negative. Doubling with `x + x` on normal numbers avoids that.

Run: `npm run test:one -- 29`

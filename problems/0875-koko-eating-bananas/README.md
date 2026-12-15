# LC 875 — Koko Eating Bananas  ✈️ flight pack

[LeetCode](https://leetcode.com/problems/koko-eating-bananas/)

## Problem (in my own words)
There are piles of bananas, `piles[i]` bananas in pile `i`. Koko has `h` hours. Each hour she picks one pile and eats up to `k` bananas from it (if the pile has fewer than `k`, she finishes it and waits the rest of that hour). Return the **smallest** integer speed `k` that lets her finish everything within `h` hours. It's guaranteed that `piles.length <= h`.

```
piles = [3,6,7,11], h = 8       →  4
piles = [30,11,23,4,20], h = 5  →  30
piles = [30,11,23,4,20], h = 6  →  23
```

## Write
`minEatingSpeed(piles, h)` in `solution.js`.

## Think about (before coding)
- For a given speed `k`, how many hours does she need? (one pile at speed k = ceil(pile / k) hours)
- If speed `k` works, does `k + 1` also work? What does that tell you about the answers?
- What's the smallest possible speed? The biggest one you'd ever need?

Run: `npm run test:one -- 875`

Open `visual.html` for a step-by-step view of the binary search (type your own piles and h). `npm run visual -- 875`

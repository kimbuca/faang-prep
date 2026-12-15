# LC 102 Binary Tree Level Order Traversal

**Pattern:** BFS by levels — `current` = level I'm reading, `next` = level I'm collecting; `current = next` when done. No `shift()`.

**Trigger:** "level by level", "each depth", "left to right per row" → BFS by levels (same shape as Rotting Oranges' minutes).

- My version pushes null children and filters them on read (safe, but one extra empty round).
- Cleaner: check children before pushing + `if (!root) return []`.
- Follow-up to do next: one queue (snapshot `queue.length` at the start of each level, use a `head` index).

**Complexity:** O(n) time · O(w) space (widest level).

Obsidian: [[Google Prep - Binary Tree Level Order Traversal, BFS by Levels]]

// PROBLEM: First Non-Repeating Character
// Find the first character that appears exactly ONCE and return its index
// (-1 if none).
//
// Example:
//   Input:  "aabcc"
//   Output: 2 (the index of 'b')
//
// Pattern: Hash map, for counting
//
// Approach:
//   1. Pass 1: count every character.
//   2. Pass 2: walk in order and return the first index whose count is 1.
//
// Time:  O(n)
// Space: O(k)

function firstNonRepeating(str) {
  const freq = new Map();
  for (const ch of str) freq.set(ch, (freq.get(ch) || 0) + 1);
  for (let i = 0; i < str.length; i++) {
    if (freq.get(str[i]) === 1) return i;
  }
  return -1;
}

// Test cases: PASS means the answer matches the expected output
const check = (got, expected) =>
  console.log(JSON.stringify(got) === JSON.stringify(expected) ? "PASS" : "FAIL", JSON.stringify(got));

check(firstNonRepeating("aabcc"), 2);
check(firstNonRepeating("leetcode"), 0);
check(firstNonRepeating("aabb"), -1);

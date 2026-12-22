// PROBLEM: Character Frequency
// Count how many times each character appears in a string.
//
// Example:
//   Input:  "hello"
//   Output: { h: 1, e: 1, l: 2, o: 1 }
//
// Pattern: Hash map, for counting
//
// Approach:
//   1. Loop over the characters.
//   2. For each one: count = (existing count or 0) + 1.
//
// Time:  O(n)
// Space: O(k), k = unique characters

function charFrequency(str) {
  const freq = new Map();
  for (const ch of str) freq.set(ch, (freq.get(ch) || 0) + 1);
  return freq;
}

// Test cases: PASS means the answer matches the expected output
const check = (got, expected) =>
  console.log(JSON.stringify(got) === JSON.stringify(expected) ? "PASS" : "FAIL", JSON.stringify(got));

check(Object.fromEntries(charFrequency("hello")), { h: 1, e: 1, l: 2, o: 1 });
check(Object.fromEntries(charFrequency("")), {});

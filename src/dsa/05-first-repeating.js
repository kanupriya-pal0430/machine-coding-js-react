// PROBLEM: First Repeating Character
// Find the first character that appears a SECOND time while reading left to
// right.
//
// Example:
//   Input:  "abca"
//   Output: "a"
//
// Pattern: Set, because only 'seen before?' matters
//
// Approach:
//   1. Walk the string with a Set.
//   2. If the character is already in the Set, it is the answer. Otherwise
//      add it.
//
// Time:  O(n)
// Space: O(k)

function firstRepeating(str) {
  const seen = new Set();
  for (const ch of str) {
    if (seen.has(ch)) return ch;
    seen.add(ch);
  }
  return null;
}

// Test cases: PASS means the answer matches the expected output
const check = (got, expected) =>
  console.log(JSON.stringify(got) === JSON.stringify(expected) ? "PASS" : "FAIL", JSON.stringify(got));

check(firstRepeating("abca"), "a");
check(firstRepeating("abcb"), "b");
check(firstRepeating("abc"), null);

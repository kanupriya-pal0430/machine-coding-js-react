// PROBLEM: Valid Anagram
// Two strings are anagrams if they use the same letters the same number of
// times, in any order (listen / silent). Check whether two strings are
// anagrams.
//
// Example 1:
//   Input:  "listen", "silent"
//   Output: true
//
// Example 2:
//   Input:  "rat", "car"
//   Output: false
//
// Pattern: Hash map, for counting
//
// Approach:
//   1. Different lengths: return false.
//   2. Count the characters of the first string.
//   3. Walk the second string and subtract. A missing character means
//      false.
//   4. At the end every count must be used up.
//
// Time:  O(n)
// Space: O(k)

function isAnagram(a, b) {
  if (a.length !== b.length) return false;
  const freq = new Map();
  for (const ch of a) freq.set(ch, (freq.get(ch) || 0) + 1);
  for (const ch of b) {
    if (!freq.has(ch)) return false;
    const count = freq.get(ch) - 1;
    if (count === 0) freq.delete(ch);
    else freq.set(ch, count);
  }
  return freq.size === 0;
}

// Test cases: PASS means the answer matches the expected output
const check = (got, expected) =>
  console.log(JSON.stringify(got) === JSON.stringify(expected) ? "PASS" : "FAIL", JSON.stringify(got));

check(isAnagram("listen", "silent"), true);
check(isAnagram("rat", "car"), false);
check(isAnagram("a", "ab"), false);

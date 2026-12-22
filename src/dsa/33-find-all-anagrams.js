// PROBLEM: Find All Anagrams in a String
// Return every start index in s where an anagram of p begins.
//
// Example:
//   Input:  s = "cbaebabacd", p = "abc"
//   Output: [0, 6]
//
// Pattern: Sliding window (fixed size) + counting
//
// Approach:
//   1. Count the letters of p.
//   2. Slide a window of p.length over s, keeping its letter counts.
//   3. When the counts match, save the left index.
//
// Time:  O(n * 26)
// Space: O(26)

function findAnagrams(s, p) {
  const need = new Map();
  const window = new Map();
  for (const ch of p) need.set(ch, (need.get(ch) || 0) + 1);

  const sameCounts = () => {
    if (need.size !== window.size) return false;
    for (const [ch, count] of need) {
      if (window.get(ch) !== count) return false;
    }
    return true;
  };

  const result = [];
  for (let right = 0; right < s.length; right++) {
    window.set(s[right], (window.get(s[right]) || 0) + 1); // add new
    const left = right - p.length + 1;
    if (left > 0) { // drop the letter that left the window
      const old = s[left - 1];
      if (window.get(old) === 1) window.delete(old);
      else window.set(old, window.get(old) - 1);
    }
    if (left >= 0 && sameCounts()) result.push(left);
  }
  return result;
}

// Test cases: PASS means the answer matches the expected output
const check = (got, expected) =>
  console.log(JSON.stringify(got) === JSON.stringify(expected) ? "PASS" : "FAIL", JSON.stringify(got));

check(findAnagrams("cbaebabacd", "abc"), [0, 6]);
check(findAnagrams("abab", "ab"), [0, 1, 2]);
check(findAnagrams("a", "ab"), []);

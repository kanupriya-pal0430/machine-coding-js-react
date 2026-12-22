// PROBLEM: Longest Repeating Character Replacement
// You can replace up to k characters. Find the longest substring that can
// become all the same letter.
//
// Example:
//   Input:  s = "AABABBA", k = 1
//   Output: 4
//
// Pattern: Sliding window (variable size)
//
// Approach:
//   1. A window is valid while (size - count of its most common letter) <=
//      k.
//   2. Grow right. When the window becomes invalid, shrink left.
//
// Time:  O(n)
// Space: O(k)

function characterReplacement(s, k) {
  const freq = new Map();
  let left = 0;
  let maxFreq = 0;
  let best = 0;
  for (let right = 0; right < s.length; right++) {
    const ch = s[right];
    freq.set(ch, (freq.get(ch) || 0) + 1);
    maxFreq = Math.max(maxFreq, freq.get(ch));
    while (right - left + 1 - maxFreq > k) { // needs too many changes
      freq.set(s[left], freq.get(s[left]) - 1);
      left++;
    }
    best = Math.max(best, right - left + 1);
  }
  return best;
}

// Test cases: PASS means the answer matches the expected output
const check = (got, expected) =>
  console.log(JSON.stringify(got) === JSON.stringify(expected) ? "PASS" : "FAIL", JSON.stringify(got));

check(characterReplacement("AABABBA", 1), 4);
check(characterReplacement("ABAB", 2), 4);

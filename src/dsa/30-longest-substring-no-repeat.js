// PROBLEM: Longest Substring Without Repeating
// Find the length of the longest substring with NO repeated character.
//
// Example:
//   Input:  "abcabcbb"
//   Output: 3 ("abc")
//
// Pattern: Sliding window (variable size)
//
// Approach:
//   1. Grow the window to the right and remember each character's last
//      index.
//   2. If the character was already seen INSIDE the window, move left past
//      it.
//   3. Keep the largest window.
//
// Time:  O(n)
// Space: O(k)

function lengthOfLongestSubstring(str) {
  const lastSeen = new Map();
  let left = 0;
  let best = 0;
  for (let right = 0; right < str.length; right++) {
    const ch = str[right];
    if (lastSeen.has(ch) && lastSeen.get(ch) >= left) {
      left = lastSeen.get(ch) + 1; // jump past the repeat
    }
    lastSeen.set(ch, right);
    best = Math.max(best, right - left + 1);
  }
  return best;
}

// Test cases: PASS means the answer matches the expected output
const check = (got, expected) =>
  console.log(JSON.stringify(got) === JSON.stringify(expected) ? "PASS" : "FAIL", JSON.stringify(got));

check(lengthOfLongestSubstring("abcabcbb"), 3);
check(lengthOfLongestSubstring("bbbbb"), 1);
check(lengthOfLongestSubstring("pwwkew"), 3);
check(lengthOfLongestSubstring(""), 0);

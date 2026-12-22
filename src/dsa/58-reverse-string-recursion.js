// PROBLEM: Reverse String with Recursion
// Reverse a string using recursion.
//
// Example:
//   Input:  "abc"
//   Output: "cba"
//
// Pattern: Recursion
//
// Approach:
//   1. Base case: length <= 1 returns the string.
//   2. Otherwise reverse everything after the first character, then add the
//      first character at the end.
//
// Time:  O(n²) in JS because of slice
// Space: O(n) call stack

function reverseRecursive(str) {
  if (str.length <= 1) return str;
  return reverseRecursive(str.slice(1)) + str[0];
}

// Test cases: PASS means the answer matches the expected output
const check = (got, expected) =>
  console.log(JSON.stringify(got) === JSON.stringify(expected) ? "PASS" : "FAIL", JSON.stringify(got));

check(reverseRecursive("abc"), "cba");
check(reverseRecursive("a"), "a");
check(reverseRecursive(""), "");

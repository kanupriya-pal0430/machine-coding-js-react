// PROBLEM: Reverse String
// Reverse a string.
//
// Example:
//   Input:  "hello"
//   Output: "olleh"
//
// Pattern: Two pointers
//
// Approach:
//   1. Built-in: spread, reverse, join.
//   2. Manual: swap the two ends and move both pointers inward.
//
// Time:  O(n)
// Space: O(n), strings are immutable in JS

function reverseString(str) {
  return [...str].reverse().join("");
}

// Manual version with two pointers
function reverseManual(str) {
  const arr = [...str];
  let left = 0;
  let right = arr.length - 1;
  while (left < right) {
    [arr[left], arr[right]] = [arr[right], arr[left]];
    left++;
    right--;
  }
  return arr.join("");
}

// Test cases: PASS means the answer matches the expected output
const check = (got, expected) =>
  console.log(JSON.stringify(got) === JSON.stringify(expected) ? "PASS" : "FAIL", JSON.stringify(got));

check(reverseString("hello"), "olleh");
check(reverseManual("hello"), "olleh");
check(reverseManual(""), "");

// PROBLEM: Palindrome Check
// A palindrome reads the same forwards and backwards (madam). Check whether
// a string is one.
//
// Example 1:
//   Input:  "madam"
//   Output: true
//
// Example 2:
//   Input:  "hello"
//   Output: false
//
// Pattern: Two pointers from both ends
//
// Approach:
//   1. Compare the two ends.
//   2. Move both inward. Any mismatch means false.
//
// Time:  O(n)
// Space: O(1)

function isPalindrome(str) {
  let left = 0;
  let right = str.length - 1;
  while (left < right) {
    if (str[left] !== str[right]) return false;
    left++;
    right--;
  }
  return true;
}

// Test cases: PASS means the answer matches the expected output
const check = (got, expected) =>
  console.log(JSON.stringify(got) === JSON.stringify(expected) ? "PASS" : "FAIL", JSON.stringify(got));

check(isPalindrome("madam"), true);
check(isPalindrome("hello"), false);
check(isPalindrome(""), true);

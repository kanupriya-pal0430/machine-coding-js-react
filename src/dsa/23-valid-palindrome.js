// PROBLEM: Valid Palindrome
// Same palindrome check, but ignore spaces, punctuation and letter case.
//
// Example:
//   Input:  "A man, a plan, a canal: Panama"
//   Output: true
//
// Pattern: Two pointers, skipping characters
//
// Approach:
//   1. Move each pointer past anything that is not a letter or digit.
//   2. Compare the lowercase characters.
//
// Time:  O(n)
// Space: O(1)

function validPalindrome(str) {
  const ok = (ch) => /[a-z0-9]/i.test(ch); // letter or digit?
  let left = 0;
  let right = str.length - 1;
  while (left < right) {
    if (!ok(str[left])) left++;
    else if (!ok(str[right])) right--;
    else if (str[left].toLowerCase() !== str[right].toLowerCase()) return false;
    else {
      left++;
      right--;
    }
  }
  return true;
}

// Test cases: PASS means the answer matches the expected output
const check = (got, expected) =>
  console.log(JSON.stringify(got) === JSON.stringify(expected) ? "PASS" : "FAIL", JSON.stringify(got));

check(validPalindrome("A man, a plan, a canal: Panama"), true);
check(validPalindrome("race a car"), false);
check(validPalindrome(" "), true);

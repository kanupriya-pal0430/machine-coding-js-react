// PROBLEM: Missing Number
// The array has n different numbers from 0 to n, so exactly one is missing.
// Find it.
//
// Example:
//   Input:  [3, 0, 1]
//   Output: 2
//
// Pattern: Single pass with math
//
// Approach:
//   1. The sum of 0..n is n * (n + 1) / 2.
//   2. Subtract the actual sum. The difference is the missing number.
//
// Time:  O(n)
// Space: O(1)

function missingNumber(nums) {
  const n = nums.length;
  const expected = (n * (n + 1)) / 2;
  const actual = nums.reduce((sum, num) => sum + num, 0);
  return expected - actual;
}

// Test cases: PASS means the answer matches the expected output
const check = (got, expected) =>
  console.log(JSON.stringify(got) === JSON.stringify(expected) ? "PASS" : "FAIL", JSON.stringify(got));

check(missingNumber([3, 0, 1]), 2);
check(missingNumber([9, 6, 4, 2, 3, 5, 7, 0, 1]), 8);
check(missingNumber([0]), 1);

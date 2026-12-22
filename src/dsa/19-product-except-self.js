// PROBLEM: Product of Array Except Self
// Build result[i] = product of every number EXCEPT nums[i], without using
// division.
//
// Example:
//   Input:  [1, 2, 3, 4]
//   Output: [24, 12, 8, 6]
//
// Pattern: Two passes: prefix and suffix products
//
// Approach:
//   1. Left pass: result[i] = product of everything before i.
//   2. Right pass: multiply by the product of everything after i.
//
// Time:  O(n)
// Space: O(1) extra, not counting the output

function productExceptSelf(nums) {
  const result = Array(nums.length).fill(1);
  let prefix = 1;
  for (let i = 0; i < nums.length; i++) {
    result[i] = prefix;
    prefix *= nums[i];
  }
  let suffix = 1;
  for (let i = nums.length - 1; i >= 0; i--) {
    result[i] *= suffix;
    suffix *= nums[i];
  }
  return result;
}

// Test cases: PASS means the answer matches the expected output
const check = (got, expected) =>
  console.log(JSON.stringify(got) === JSON.stringify(expected) ? "PASS" : "FAIL", JSON.stringify(got));

check(productExceptSelf([1, 2, 3, 4]), [24, 12, 8, 6]);
check(productExceptSelf([2, 3]), [3, 2]);

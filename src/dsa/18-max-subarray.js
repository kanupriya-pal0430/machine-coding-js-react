// PROBLEM: Maximum Subarray Sum (Kadane)
// Find the largest sum of a CONTIGUOUS subarray (elements next to each
// other).
//
// Example:
//   Input:  [-2, 1, -3, 4, -1, 2, 1, -5, 4]
//   Output: 6 ([4, -1, 2, 1])
//
// Pattern: Single pass (Kadane's algorithm)
//
// Approach:
//   1. At each number decide: add it to the running sum, or start fresh
//      from it. Take the bigger one.
//   2. Keep the best sum seen.
//
// Time:  O(n)
// Space: O(1)

function maxSubArray(nums) {
  let current = nums[0];
  let best = nums[0];
  for (let i = 1; i < nums.length; i++) {
    current = Math.max(nums[i], current + nums[i]); // extend or restart
    best = Math.max(best, current);
  }
  return best;
}

// Test cases: PASS means the answer matches the expected output
const check = (got, expected) =>
  console.log(JSON.stringify(got) === JSON.stringify(expected) ? "PASS" : "FAIL", JSON.stringify(got));

check(maxSubArray([-2, 1, -3, 4, -1, 2, 1, -5, 4]), 6);
check(maxSubArray([-1]), -1);
check(maxSubArray([5, 4, -1, 7, 8]), 23);

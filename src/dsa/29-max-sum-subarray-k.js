// PROBLEM: Max Sum Subarray of Size K
// Find the largest sum of any k CONSECUTIVE numbers.
//
// Example:
//   Input:  [2, 1, 5, 1, 3, 2], k = 3
//   Output: 9 ([5, 1, 3])
//
// Pattern: Sliding window (fixed size)
//
// Approach:
//   1. Add up the first k numbers.
//   2. Slide: add the number coming in, subtract the number going out.
//   3. Keep the best sum.
//
// Time:  O(n)
// Space: O(1)

function maxSumSubarray(nums, k) {
  if (k > nums.length) return null;
  let sum = 0;
  for (let i = 0; i < k; i++) sum += nums[i];
  let best = sum;
  for (let i = k; i < nums.length; i++) {
    sum += nums[i] - nums[i - k]; // add new, drop old
    best = Math.max(best, sum);
  }
  return best;
}

// Test cases: PASS means the answer matches the expected output
const check = (got, expected) =>
  console.log(JSON.stringify(got) === JSON.stringify(expected) ? "PASS" : "FAIL", JSON.stringify(got));

check(maxSumSubarray([2, 1, 5, 1, 3, 2], 3), 9);
check(maxSumSubarray([1, 2], 3), null);

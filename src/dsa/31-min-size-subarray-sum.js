// PROBLEM: Minimum Size Subarray Sum
// Find the length of the SHORTEST contiguous subarray with sum >= target (0
// if none).
//
// Example:
//   Input:  target = 7, nums = [2, 3, 1, 2, 4, 3]
//   Output: 2 ([4, 3])
//
// Pattern: Sliding window (variable size)
//
// Approach:
//   1. Grow right and add to the sum.
//   2. While sum >= target, save the length and shrink from the left.
//
// Time:  O(n)
// Space: O(1)

function minSubArrayLen(target, nums) {
  let left = 0;
  let sum = 0;
  let best = Infinity;
  for (let right = 0; right < nums.length; right++) {
    sum += nums[right];
    while (sum >= target) {
      best = Math.min(best, right - left + 1);
      sum -= nums[left++]; // shrink
    }
  }
  return best === Infinity ? 0 : best;
}

// Test cases: PASS means the answer matches the expected output
const check = (got, expected) =>
  console.log(JSON.stringify(got) === JSON.stringify(expected) ? "PASS" : "FAIL", JSON.stringify(got));

check(minSubArrayLen(7, [2, 3, 1, 2, 4, 3]), 2);
check(minSubArrayLen(4, [1, 4, 4]), 1);
check(minSubArrayLen(100, [1, 2]), 0);

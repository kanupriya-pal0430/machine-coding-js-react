// PROBLEM: Max and Min in Array
// Find the smallest and the largest value in the array.
//
// Example:
//   Input:  [3, 1, 9, 4]
//   Output: { min: 1, max: 9 }
//
// Pattern: Single pass
//
// Approach:
//   1. Start min and max at the first value.
//   2. Compare every other value with both.
//
// Time:  O(n)
// Space: O(1)

function minMax(nums) {
  if (!nums.length) return null;
  let min = nums[0];
  let max = nums[0];
  for (const num of nums) {
    if (num < min) min = num;
    if (num > max) max = num;
  }
  return { min, max };
}

// Test cases: PASS means the answer matches the expected output
const check = (got, expected) =>
  console.log(JSON.stringify(got) === JSON.stringify(expected) ? "PASS" : "FAIL", JSON.stringify(got));

check(minMax([3, 1, 9, 4]), { min: 1, max: 9 });
check(minMax([5]), { min: 5, max: 5 });
check(minMax([]), null);

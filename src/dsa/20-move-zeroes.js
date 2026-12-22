// PROBLEM: Move Zeroes to End
// Move all zeros to the end, keeping the order of the other numbers. Do it
// in place.
//
// Example:
//   Input:  [0, 1, 0, 3, 12]
//   Output: [1, 3, 12, 0, 0]
//
// Pattern: Single pass with a write pointer
//
// Approach:
//   1. Copy every non-zero to the next write position.
//   2. Fill the rest with zeros.
//
// Time:  O(n)
// Space: O(1)

function moveZeroes(nums) {
  let write = 0; // where the next non-zero goes
  for (const num of nums) {
    if (num !== 0) nums[write++] = num;
  }
  while (write < nums.length) nums[write++] = 0;
  return nums;
}

// Test cases: PASS means the answer matches the expected output
const check = (got, expected) =>
  console.log(JSON.stringify(got) === JSON.stringify(expected) ? "PASS" : "FAIL", JSON.stringify(got));

check(moveZeroes([0, 1, 0, 3, 12]), [1, 3, 12, 0, 0]);
check(moveZeroes([0]), [0]);

// PROBLEM: Search Insert Position
// Return target's index, or the index where it should be inserted to keep
// the array sorted.
//
// Example:
//   Input:  [1, 3, 5, 6], target = 4
//   Output: 2
//
// Pattern: Binary search (lower bound)
//
// Approach:
//   1. Find the first position whose value is >= target.
//   2. That position is the answer either way.
//
// Time:  O(log n)
// Space: O(1)

function searchInsert(nums, target) {
  let left = 0;
  let right = nums.length;
  while (left < right) {
    const mid = Math.floor((left + right) / 2);
    if (nums[mid] < target) left = mid + 1;
    else right = mid;
  }
  return left; // first index with nums[i] >= target
}

// Test cases: PASS means the answer matches the expected output
const check = (got, expected) =>
  console.log(JSON.stringify(got) === JSON.stringify(expected) ? "PASS" : "FAIL", JSON.stringify(got));

check(searchInsert([1, 3, 5, 6], 5), 2);
check(searchInsert([1, 3, 5, 6], 2), 1);
check(searchInsert([1, 3, 5, 6], 7), 4);
check(searchInsert([1, 3, 5, 6], 0), 0);

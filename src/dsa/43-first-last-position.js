// PROBLEM: First and Last Position of Target
// The target can repeat. Return its FIRST and LAST index ([-1, -1] if
// missing).
//
// Example:
//   Input:  [5, 7, 7, 8, 8, 10], target = 8
//   Output: [3, 4]
//
// Pattern: Binary search (lower bound, twice)
//
// Approach:
//   1. first = lower bound of target.
//   2. last = lower bound of (target + 1), minus 1.
//
// Time:  O(log n)
// Space: O(1)

function searchRange(nums, target) {
  function lowerBound(value) {
    let left = 0;
    let right = nums.length;
    while (left < right) {
      const mid = Math.floor((left + right) / 2);
      if (nums[mid] < value) left = mid + 1;
      else right = mid;
    }
    return left;
  }

  const first = lowerBound(target);
  if (nums[first] !== target) return [-1, -1];
  return [first, lowerBound(target + 1) - 1];
}

// Test cases: PASS means the answer matches the expected output
const check = (got, expected) =>
  console.log(JSON.stringify(got) === JSON.stringify(expected) ? "PASS" : "FAIL", JSON.stringify(got));

check(searchRange([5, 7, 7, 8, 8, 10], 8), [3, 4]);
check(searchRange([5, 7, 7, 8, 8, 10], 6), [-1, -1]);
check(searchRange([], 0), [-1, -1]);

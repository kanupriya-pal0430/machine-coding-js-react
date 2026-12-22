// PROBLEM: Search in Rotated Sorted Array
// A sorted array was rotated at some point ([4, 5, 6, 7, 0, 1, 2]). Find
// target in O(log n).
//
// Example:
//   Input:  [4, 5, 6, 7, 0, 1, 2], target = 0
//   Output: 4
//
// Pattern: Binary search
//
// Approach:
//   1. At every mid, at least ONE half is still sorted.
//   2. If target is inside that sorted half, search there. Otherwise search
//      the other half.
//
// Time:  O(log n)
// Space: O(1)

function searchRotated(nums, target) {
  let left = 0;
  let right = nums.length - 1;
  while (left <= right) {
    const mid = Math.floor((left + right) / 2);
    if (nums[mid] === target) return mid;

    if (nums[left] <= nums[mid]) { // left half is sorted
      if (nums[left] <= target && target < nums[mid]) right = mid - 1;
      else left = mid + 1;
    } else { // right half is sorted
      if (nums[mid] < target && target <= nums[right]) left = mid + 1;
      else right = mid - 1;
    }
  }
  return -1;
}

// Test cases: PASS means the answer matches the expected output
const check = (got, expected) =>
  console.log(JSON.stringify(got) === JSON.stringify(expected) ? "PASS" : "FAIL", JSON.stringify(got));

check(searchRotated([4, 5, 6, 7, 0, 1, 2], 0), 4);
check(searchRotated([4, 5, 6, 7, 0, 1, 2], 3), -1);
check(searchRotated([1], 1), 0);

// PROBLEM: Binary Search
// Find the index of target in a SORTED array (-1 if not found).
//
// Example:
//   Input:  [-1, 0, 3, 5, 9, 12], target = 9
//   Output: 4
//
// Pattern: Binary search
//
// Approach:
//   1. Check the middle.
//   2. Match: done. Target bigger: search the right half. Smaller: search
//      the left half.
//
// Time:  O(log n)
// Space: O(1)

function binarySearch(nums, target) {
  let left = 0;
  let right = nums.length - 1;
  while (left <= right) {
    const mid = Math.floor((left + right) / 2);
    if (nums[mid] === target) return mid;
    if (nums[mid] < target) left = mid + 1;
    else right = mid - 1;
  }
  return -1;
}

// Test cases: PASS means the answer matches the expected output
const check = (got, expected) =>
  console.log(JSON.stringify(got) === JSON.stringify(expected) ? "PASS" : "FAIL", JSON.stringify(got));

check(binarySearch([-1, 0, 3, 5, 9, 12], 9), 4);
check(binarySearch([-1, 0, 3, 5, 9, 12], 2), -1);
check(binarySearch([], 1), -1);

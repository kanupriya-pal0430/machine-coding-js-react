// PROBLEM: Two Sum (Sorted Array)
// Two Sum again, but the array is SORTED.
//
// Example:
//   Input:  [2, 7, 11, 15], target = 9
//   Output: [0, 1]
//
// Pattern: Two pointers, because the data is sorted
//
// Approach:
//   1. Start at both ends.
//   2. Sum too small: move left up. Sum too big: move right down.
//
// Time:  O(n)
// Space: O(1)

function twoSumSorted(nums, target) {
  let left = 0;
  let right = nums.length - 1;
  while (left < right) {
    const sum = nums[left] + nums[right];
    if (sum === target) return [left, right];
    if (sum < target) left++;
    else right--;
  }
  return [];
}

// Test cases: PASS means the answer matches the expected output
const check = (got, expected) =>
  console.log(JSON.stringify(got) === JSON.stringify(expected) ? "PASS" : "FAIL", JSON.stringify(got));

check(twoSumSorted([2, 7, 11, 15], 9), [0, 1]);
check(twoSumSorted([1, 3, 4, 6], 10), [2, 3]);
check(twoSumSorted([1, 2], 9), []);

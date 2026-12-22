// PROBLEM: Sort 0s, 1s and 2s (Dutch Flag)
// The array has only 0, 1 and 2. Sort it in ONE pass, in place.
//
// Example:
//   Input:  [2, 0, 2, 1, 1, 0]
//   Output: [0, 0, 1, 1, 2, 2]
//
// Pattern: Three pointers
//
// Approach:
//   1. low = where the next 0 goes, high = where the next 2 goes, mid =
//      current.
//   2. 0: swap to low, move low and mid. 1: move mid. 2: swap to high, move
//      high only.
//
// Time:  O(n)
// Space: O(1)

function sortColors(nums) {
  let low = 0;
  let mid = 0;
  let high = nums.length - 1;
  while (mid <= high) {
    if (nums[mid] === 0) {
      [nums[low], nums[mid]] = [nums[mid], nums[low]];
      low++;
      mid++;
    } else if (nums[mid] === 1) {
      mid++;
    } else {
      [nums[mid], nums[high]] = [nums[high], nums[mid]];
      high--; // don't move mid: the swapped value is not checked yet
    }
  }
  return nums;
}

// Test cases: PASS means the answer matches the expected output
const check = (got, expected) =>
  console.log(JSON.stringify(got) === JSON.stringify(expected) ? "PASS" : "FAIL", JSON.stringify(got));

check(sortColors([2, 0, 2, 1, 1, 0]), [0, 0, 1, 1, 2, 2]);
check(sortColors([2, 0, 1]), [0, 1, 2]);

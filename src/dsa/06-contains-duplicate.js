// PROBLEM: Contains Duplicate
// Return true if any value appears more than once in the array.
//
// Example:
//   Input:  [1, 2, 3, 1]
//   Output: true
//
// Pattern: Set
//
// Approach:
//   1. Put everything in a Set.
//   2. If the Set is smaller than the array, something repeated.
//
// Time:  O(n)
// Space: O(n)

function containsDuplicate(nums) {
  return new Set(nums).size !== nums.length;
}

// Test cases: PASS means the answer matches the expected output
const check = (got, expected) =>
  console.log(JSON.stringify(got) === JSON.stringify(expected) ? "PASS" : "FAIL", JSON.stringify(got));

check(containsDuplicate([1, 2, 3, 1]), true);
check(containsDuplicate([1, 2, 3]), false);

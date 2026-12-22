// PROBLEM: Remove Duplicates from Array
// Return the array without duplicates, keeping the first occurrence of each
// value.
//
// Example:
//   Input:  [1, 2, 2, 3, 1]
//   Output: [1, 2, 3]
//
// Pattern: Set
//
// Approach:
//   1. new Set(arr) drops repeats and keeps the first occurrence.
//   2. Spread it back into an array.
//
// Time:  O(n)
// Space: O(n)

function removeDuplicates(nums) {
  return [...new Set(nums)];
}

// Test cases: PASS means the answer matches the expected output
const check = (got, expected) =>
  console.log(JSON.stringify(got) === JSON.stringify(expected) ? "PASS" : "FAIL", JSON.stringify(got));

check(removeDuplicates([1, 2, 2, 3, 1]), [1, 2, 3]);
check(removeDuplicates([]), []);

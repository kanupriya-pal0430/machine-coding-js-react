// PROBLEM: Remove Duplicates (Sorted, In Place)
// In a SORTED array, remove duplicates in place and return the new length.
// The unique values move to the front.
//
// Example:
//   Input:  [1, 1, 2, 2, 3]
//   Output: 3 (array starts with [1, 2, 3])
//
// Pattern: Two pointers: read and write
//
// Approach:
//   1. In sorted data, duplicates sit next to each other.
//   2. Write a value only when it differs from the one before it.
//
// Time:  O(n)
// Space: O(1)

function removeDuplicatesSorted(nums) {
  if (!nums.length) return 0;
  let write = 1;
  for (let read = 1; read < nums.length; read++) {
    if (nums[read] !== nums[read - 1]) nums[write++] = nums[read];
  }
  return write; // new length
}

// Test cases: PASS means the answer matches the expected output
const check = (got, expected) =>
  console.log(JSON.stringify(got) === JSON.stringify(expected) ? "PASS" : "FAIL", JSON.stringify(got));

const nums = [1, 1, 2, 2, 3];
check(removeDuplicatesSorted(nums), 3);
check(nums.slice(0, 3), [1, 2, 3]);
check(removeDuplicatesSorted([]), 0);

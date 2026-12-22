// PROBLEM: Find Duplicate Number
// Return the first number that appears twice in the array (-1 if none).
//
// Example:
//   Input:  [1, 3, 4, 2, 2]
//   Output: 2
//
// Pattern: Set
//
// Approach:
//   1. Walk the array with a Set.
//   2. Return the first number that is already in the Set.
//
// Time:  O(n)
// Space: O(n)

function findDuplicate(nums) {
  const seen = new Set();
  for (const num of nums) {
    if (seen.has(num)) return num;
    seen.add(num);
  }
  return -1;
}

// Test cases: PASS means the answer matches the expected output
const check = (got, expected) =>
  console.log(JSON.stringify(got) === JSON.stringify(expected) ? "PASS" : "FAIL", JSON.stringify(got));

check(findDuplicate([1, 3, 4, 2, 2]), 2);
check(findDuplicate([1, 2, 3]), -1);

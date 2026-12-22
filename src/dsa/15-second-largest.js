// PROBLEM: Second Largest
// Find the second largest DIFFERENT value (null if there is none).
//
// Example:
//   Input:  [5, 1, 5, 4]
//   Output: 4
//
// Pattern: Single pass with two variables
//
// Approach:
//   1. Keep largest and second.
//   2. A new largest pushes the old largest down into second.
//   3. Otherwise, a value between them becomes second.
//
// Time:  O(n)
// Space: O(1)

function secondLargest(nums) {
  let largest = -Infinity;
  let second = -Infinity;
  for (const num of nums) {
    if (num > largest) {
      second = largest;
      largest = num;
    } else if (num > second && num !== largest) {
      second = num;
    }
  }
  return second === -Infinity ? null : second;
}

// Test cases: PASS means the answer matches the expected output
const check = (got, expected) =>
  console.log(JSON.stringify(got) === JSON.stringify(expected) ? "PASS" : "FAIL", JSON.stringify(got));

check(secondLargest([5, 1, 5, 4]), 4);
check(secondLargest([1, 2]), 1);
check(secondLargest([7, 7]), null);

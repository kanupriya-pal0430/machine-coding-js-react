// PROBLEM: Majority Element
// One value appears MORE than n / 2 times. Find it without extra memory.
//
// Example:
//   Input:  [2, 2, 1, 1, 1, 2, 2]
//   Output: 2
//
// Pattern: Single pass (Boyer-Moore voting)
//
// Approach:
//   1. Keep a candidate and a count.
//   2. Same as candidate: count + 1. Different: count - 1.
//   3. When count reaches 0, pick the current number as the new candidate.
//
// Time:  O(n)
// Space: O(1)

function majorityElement(nums) {
  let candidate = null;
  let count = 0;
  for (const num of nums) {
    if (count === 0) candidate = num;
    count += num === candidate ? 1 : -1;
  }
  return candidate;
}

// Test cases: PASS means the answer matches the expected output
const check = (got, expected) =>
  console.log(JSON.stringify(got) === JSON.stringify(expected) ? "PASS" : "FAIL", JSON.stringify(got));

check(majorityElement([2, 2, 1, 1, 1, 2, 2]), 2);
check(majorityElement([3, 2, 3]), 3);

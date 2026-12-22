// PROBLEM: Intersection of Two Arrays
// Return the values that are in both arrays, each listed once.
//
// Example:
//   Input:  [1, 2, 2, 1], [2, 2]
//   Output: [2]
//
// Pattern: Set
//
// Approach:
//   1. Put array A in a Set.
//   2. Walk array B. Values found in A go into a result Set, which keeps
//      them unique.
//   3. Spread the result.
//
// Time:  O(n + m)
// Space: O(n)

function intersection(a, b) {
  const setA = new Set(a);
  const result = new Set();
  for (const num of b) {
    if (setA.has(num)) result.add(num);
  }
  return [...result];
}

// Test cases: PASS means the answer matches the expected output
const check = (got, expected) =>
  console.log(JSON.stringify(got) === JSON.stringify(expected) ? "PASS" : "FAIL", JSON.stringify(got));

check(intersection([1, 2, 2, 1], [2, 2]), [2]);
check(intersection([4, 9, 5], [9, 4, 9, 8, 4]), [9, 4]);
check(intersection([1], [2]), []);

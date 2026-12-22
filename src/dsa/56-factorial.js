// PROBLEM: Factorial
// n! = n x (n - 1) x ... x 1. Return n!.
//
// Example:
//   Input:  5
//   Output: 120
//
// Pattern: Recursion
//
// Approach:
//   1. Base case: n <= 1 returns 1.
//   2. Otherwise return n * factorial(n - 1).
//
// Time:  O(n)
// Space: O(n) call stack

function factorial(n) {
  if (n < 0) throw new Error("n must be 0 or more");
  if (n <= 1) return 1; // base case
  return n * factorial(n - 1);
}

// Test cases: PASS means the answer matches the expected output
const check = (got, expected) =>
  console.log(JSON.stringify(got) === JSON.stringify(expected) ? "PASS" : "FAIL", JSON.stringify(got));

check(factorial(5), 120);
check(factorial(0), 1);
check(factorial(1), 1);

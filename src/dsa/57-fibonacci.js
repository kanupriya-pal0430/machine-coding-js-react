// PROBLEM: Fibonacci
// Each number is the sum of the previous two: 0, 1, 1, 2, 3, 5, 8... Return
// the nth number.
//
// Example:
//   Input:  6
//   Output: 8
//
// Pattern: Iteration (better than plain recursion)
//
// Approach:
//   1. Keep two variables a and b.
//   2. Move them forward n times: a, b = b, a + b.
//
// Time:  O(n)
// Space: O(1)

function fibonacci(n) {
  if (n <= 1) return n;
  let a = 0;
  let b = 1;
  for (let i = 2; i <= n; i++) {
    [a, b] = [b, a + b];
  }
  return b;
}

// Test cases: PASS means the answer matches the expected output
const check = (got, expected) =>
  console.log(JSON.stringify(got) === JSON.stringify(expected) ? "PASS" : "FAIL", JSON.stringify(got));

check(fibonacci(6), 8);
check(fibonacci(10), 55);
check(fibonacci(0), 0);

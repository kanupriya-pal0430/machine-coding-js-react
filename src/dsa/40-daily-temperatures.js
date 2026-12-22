// PROBLEM: Daily Temperatures
// For each day, how many days until a WARMER day? 0 if never.
//
// Example:
//   Input:  [73, 74, 75, 71, 69, 72, 76, 73]
//   Output: [1, 1, 4, 2, 1, 1, 0, 0]
//
// Pattern: Monotonic stack
//
// Approach:
//   1. Same as Next Greater Element.
//   2. Save the gap in days (i - prev) instead of the value.
//
// Time:  O(n)
// Space: O(n)

function dailyTemperatures(temps) {
  const result = Array(temps.length).fill(0);
  const stack = [];
  for (let i = 0; i < temps.length; i++) {
    while (stack.length && temps[i] > temps[stack[stack.length - 1]]) {
      const prev = stack.pop();
      result[prev] = i - prev; // gap in days
    }
    stack.push(i);
  }
  return result;
}

// Test cases: PASS means the answer matches the expected output
const check = (got, expected) =>
  console.log(JSON.stringify(got) === JSON.stringify(expected) ? "PASS" : "FAIL", JSON.stringify(got));

check(dailyTemperatures([73, 74, 75, 71, 69, 72, 76, 73]), [1, 1, 4, 2, 1, 1, 0, 0]);
check(dailyTemperatures([30, 60, 90]), [1, 1, 0]);

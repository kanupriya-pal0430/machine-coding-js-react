// PROBLEM: Next Greater Element
// For each number, find the first bigger number to its RIGHT (-1 if none).
//
// Example:
//   Input:  [2, 1, 3]
//   Output: [3, 3, -1]
//
// Pattern: Monotonic stack
//
// Approach:
//   1. Keep a stack of indexes still waiting for an answer.
//   2. When a bigger number comes, pop every smaller one and give it this
//      number.
//   3. Push the current index.
//
// Time:  O(n)
// Space: O(n)

function nextGreater(nums) {
  const result = Array(nums.length).fill(-1);
  const stack = []; // indexes waiting for an answer
  for (let i = 0; i < nums.length; i++) {
    while (stack.length && nums[i] > nums[stack[stack.length - 1]]) {
      result[stack.pop()] = nums[i];
    }
    stack.push(i);
  }
  return result;
}

// Test cases: PASS means the answer matches the expected output
const check = (got, expected) =>
  console.log(JSON.stringify(got) === JSON.stringify(expected) ? "PASS" : "FAIL", JSON.stringify(got));

check(nextGreater([2, 1, 3]), [3, 3, -1]);
check(nextGreater([4, 5, 2, 25]), [5, 25, 25, -1]);
check(nextGreater([3, 2, 1]), [-1, -1, -1]);

// PROBLEM: Valid Parentheses
// Check that brackets are balanced and correctly nested.
//
// Example 1:
//   Input:  "({[]})"
//   Output: true
//
// Example 2:
//   Input:  "(]"
//   Output: false
//
// Pattern: Stack, because the most recent open bracket must close first
//
// Approach:
//   1. Push every opening bracket.
//   2. On a closing bracket, pop. It must be the matching opener.
//   3. At the end the stack must be empty.
//
// Time:  O(n)
// Space: O(n)

function isValidParentheses(s) {
  const match = { ")": "(", "]": "[", "}": "{" };
  const stack = [];
  for (const ch of s) {
    if (ch === "(" || ch === "[" || ch === "{") stack.push(ch);
    else if (stack.pop() !== match[ch]) return false;
  }
  return stack.length === 0;
}

// Test cases: PASS means the answer matches the expected output
const check = (got, expected) =>
  console.log(JSON.stringify(got) === JSON.stringify(expected) ? "PASS" : "FAIL", JSON.stringify(got));

check(isValidParentheses("({[]})"), true);
check(isValidParentheses("(]"), false);
check(isValidParentheses("("), false);
check(isValidParentheses(""), true);

// PROBLEM: Generate All Subsets
// Generate every possible subset of the array.
//
// Example:
//   Input:  [1, 2]
//   Output: [[], [2], [1], [1, 2]]
//
// Pattern: Backtracking: try, recurse, undo
//
// Approach:
//   1. At each index there are two choices: skip the number, or take it.
//   2. Take it: push, recurse, then pop to undo.
//   3. At the end of the array, save a copy of the current subset.
//
// Time:  O(n * 2^n)
// Space: O(n)

function subsets(nums) {
  const result = [];
  const current = [];

  function backtrack(index) {
    if (index === nums.length) {
      result.push([...current]); // save a copy
      return;
    }
    backtrack(index + 1); // skip
    current.push(nums[index]); // take
    backtrack(index + 1);
    current.pop(); // undo
  }

  backtrack(0);
  return result;
}

// Test cases: PASS means the answer matches the expected output
const check = (got, expected) =>
  console.log(JSON.stringify(got) === JSON.stringify(expected) ? "PASS" : "FAIL", JSON.stringify(got));

check(subsets([1, 2]), [[], [2], [1], [1, 2]]);
check(subsets([]).length, 1);
check(subsets([1, 2, 3]).length, 8);

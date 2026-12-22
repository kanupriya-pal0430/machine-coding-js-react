// PROBLEM: Flatten Array
// Given a nested array `arr` and a number `depth`, return a new array in
// which sub-arrays are flattened up to `depth` levels.
// Do not use the built-in Array.prototype.flat.
//
// Example 1:
//   Input:  arr = [1, [2, [3, [4]]]], depth = 1
//   Output: [1, 2, [3, [4]]]
//
// Example 2:
//   Input:  arr = [1, [2, [3, [4]]]], depth = Infinity
//   Output: [1, 2, 3, 4]
//
// Example 3:
//   Input:  arr = [[], [1], [[2]]], depth = 1
//   Output: [1, [2]]
//
// Constraints:
//   - 0 <= total number of items <= 10^5
//   - depth >= 0 (default 1). depth = 0 returns a copy of arr
//   - Only arrays are flattened. Every other value is kept as it is
//
// Approach (recursion):
//   Walk the array. If an item is an array and depth > 0, flatten it with
//   depth - 1 and add its items. Otherwise add the item as it is.
//
// Time:  O(n), every item is visited once (n = all items at all levels)
// Space: O(d) for the recursion stack (d = nesting depth), plus the output

function flat(arr, depth = 1) {
  const result = [];
  for (const item of arr) {
    if (Array.isArray(item) && depth > 0) result.push(...flat(item, depth - 1));
    else result.push(item);
  }
  return result;
}

// Test cases: PASS means the answer matches the expected output
const check = (got, expected) =>
  console.log(JSON.stringify(got) === JSON.stringify(expected) ? "PASS" : "FAIL", JSON.stringify(got));

check(flat([1, [2, [3, [4]]]], 1), [1, 2, [3, [4]]]);
check(flat([1, [2, [3, [4]]]], Infinity), [1, 2, 3, 4]);
check(flat([[], [1], [[2]]], 1), [1, [2]]);
check(flat([1, [2]], 0), [1, [2]]);
check(flat([], 1), []);

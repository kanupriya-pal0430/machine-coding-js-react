// PROBLEM: Merge Two Sorted Arrays
// Combine two sorted arrays into one sorted array.
//
// Example:
//   Input:  [1, 3, 5], [2, 4, 6]
//   Output: [1, 2, 3, 4, 5, 6]
//
// Pattern: Two pointers
//
// Approach:
//   1. Compare the fronts of both arrays and take the smaller one.
//   2. When one runs out, add the rest of the other.
//
// Time:  O(n + m)
// Space: O(n + m)

function mergeSorted(a, b) {
  const result = [];
  let i = 0;
  let j = 0;
  while (i < a.length && j < b.length) {
    if (a[i] <= b[j]) result.push(a[i++]);
    else result.push(b[j++]);
  }
  return result.concat(a.slice(i), b.slice(j));
}

// Test cases: PASS means the answer matches the expected output
const check = (got, expected) =>
  console.log(JSON.stringify(got) === JSON.stringify(expected) ? "PASS" : "FAIL", JSON.stringify(got));

check(mergeSorted([1, 3, 5], [2, 4, 6]), [1, 2, 3, 4, 5, 6]);
check(mergeSorted([], [1]), [1]);

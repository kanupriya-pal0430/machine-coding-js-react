// PROBLEM: Quick Sort
// Sort using a pivot.
//
// Example:
//   Input:  [3, 6, 1, 8, 2]
//   Output: [1, 2, 3, 6, 8]
//
// Pattern: Divide and conquer
//
// Approach:
//   1. Pick a pivot (here the last value).
//   2. Split the rest into smaller and bigger.
//   3. Sort both sides recursively and join: left + pivot + right.
//
// Time:  O(n log n) average, O(n²) worst
// Space: O(n)

function quickSort(arr) {
  if (arr.length <= 1) return arr;
  const pivot = arr[arr.length - 1];
  const left = [];
  const right = [];
  for (let i = 0; i < arr.length - 1; i++) {
    if (arr[i] < pivot) left.push(arr[i]);
    else right.push(arr[i]);
  }
  return [...quickSort(left), pivot, ...quickSort(right)];
}

// Test cases: PASS means the answer matches the expected output
const check = (got, expected) =>
  console.log(JSON.stringify(got) === JSON.stringify(expected) ? "PASS" : "FAIL", JSON.stringify(got));

check(quickSort([3, 6, 1, 8, 2]), [1, 2, 3, 6, 8]);
check(quickSort([2, 2, 1]), [1, 2, 2]);

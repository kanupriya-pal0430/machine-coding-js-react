// PROBLEM: Search a 2D Matrix
// Each row is sorted and each row starts after the previous one ends. Find
// target.
//
// Example:
//   Input:  [[1, 3, 5, 7], [10, 11, 16, 20], [23, 30, 34, 60]], target = 3
//   Output: true
//
// Pattern: Binary search on a flat index
//
// Approach:
//   1. Treat the matrix as one sorted array of rows * cols items.
//   2. Index i is matrix[floor(i / cols)][i % cols].
//
// Time:  O(log(rows * cols))
// Space: O(1)

function searchMatrix(matrix, target) {
  if (!matrix.length || !matrix[0].length) return false;
  const rows = matrix.length;
  const cols = matrix[0].length;
  let left = 0;
  let right = rows * cols - 1;
  while (left <= right) {
    const mid = Math.floor((left + right) / 2);
    const value = matrix[Math.floor(mid / cols)][mid % cols];
    if (value === target) return true;
    if (value < target) left = mid + 1;
    else right = mid - 1;
  }
  return false;
}

// Test cases: PASS means the answer matches the expected output
const check = (got, expected) =>
  console.log(JSON.stringify(got) === JSON.stringify(expected) ? "PASS" : "FAIL", JSON.stringify(got));

const matrix = [[1, 3, 5, 7], [10, 11, 16, 20], [23, 30, 34, 60]];
check(searchMatrix(matrix, 3), true);
check(searchMatrix(matrix, 13), false);

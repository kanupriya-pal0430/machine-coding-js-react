// PROBLEM: Rotate Matrix 90°
// Rotate an n x n matrix 90° clockwise, in place.
//
// Example:
//   Input:  [[1, 2, 3], [4, 5, 6], [7, 8, 9]]
//   Output: [[7, 4, 1], [8, 5, 2], [9, 6, 3]]
//
// Pattern: Matrix index tricks
//
// Approach:
//   1. Transpose: swap matrix[r][c] with matrix[c][r].
//   2. Reverse every row.
//
// Time:  O(n²)
// Space: O(1)

function rotateMatrix(matrix) {
  const n = matrix.length;
  for (let r = 0; r < n; r++) { // 1) transpose
    for (let c = r + 1; c < n; c++) {
      [matrix[r][c], matrix[c][r]] = [matrix[c][r], matrix[r][c]];
    }
  }
  for (const row of matrix) row.reverse(); // 2) reverse each row
  return matrix;
}

// Test cases: PASS means the answer matches the expected output
const check = (got, expected) =>
  console.log(JSON.stringify(got) === JSON.stringify(expected) ? "PASS" : "FAIL", JSON.stringify(got));

check(rotateMatrix([[1, 2, 3], [4, 5, 6], [7, 8, 9]]), [[7, 4, 1], [8, 5, 2], [9, 6, 3]]);
check(rotateMatrix([[1, 2], [3, 4]]), [[3, 1], [4, 2]]);

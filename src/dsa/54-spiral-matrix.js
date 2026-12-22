// PROBLEM: Spiral Matrix
// Return the matrix values in spiral order: right, down, left, up, then
// repeat inward.
//
// Example:
//   Input:  [[1, 2, 3], [4, 5, 6], [7, 8, 9]]
//   Output: [1, 2, 3, 6, 9, 8, 7, 4, 5]
//
// Pattern: Four boundaries
//
// Approach:
//   1. Keep top, bottom, left and right.
//   2. Read one edge, then move that boundary inward.
//   3. Check the boundaries again before the bottom and left edges, so a
//      single row or column is not read twice.
//
// Time:  O(rows * cols)
// Space: O(1) extra

function spiralOrder(matrix) {
  const result = [];
  if (!matrix.length) return result;
  let top = 0;
  let bottom = matrix.length - 1;
  let left = 0;
  let right = matrix[0].length - 1;

  while (top <= bottom && left <= right) {
    for (let c = left; c <= right; c++) result.push(matrix[top][c]);
    top++;
    for (let r = top; r <= bottom; r++) result.push(matrix[r][right]);
    right--;
    if (top <= bottom) {
      for (let c = right; c >= left; c--) result.push(matrix[bottom][c]);
      bottom--;
    }
    if (left <= right) {
      for (let r = bottom; r >= top; r--) result.push(matrix[r][left]);
      left++;
    }
  }
  return result;
}

// Test cases: PASS means the answer matches the expected output
const check = (got, expected) =>
  console.log(JSON.stringify(got) === JSON.stringify(expected) ? "PASS" : "FAIL", JSON.stringify(got));

check(spiralOrder([[1, 2, 3], [4, 5, 6], [7, 8, 9]]), [1, 2, 3, 6, 9, 8, 7, 4, 5]);
check(spiralOrder([[1, 2, 3, 4], [5, 6, 7, 8], [9, 10, 11, 12]]), [1, 2, 3, 4, 8, 12, 11, 10, 9, 5, 6, 7]);
check(spiralOrder([]), []);

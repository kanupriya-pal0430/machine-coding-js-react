// PROBLEM: Container With Most Water
// Each height is a vertical line. Pick two lines that hold the most water.
// Area = width x the SHORTER height.
//
// Example:
//   Input:  [1, 8, 6, 2, 5, 4, 8, 3, 7]
//   Output: 49
//
// Pattern: Two pointers from both ends
//
// Approach:
//   1. Start at both ends, the widest container.
//   2. Calculate the area and keep the best.
//   3. Move the SHORTER side inward, because it limits the area.
//
// Time:  O(n)
// Space: O(1)

function maxArea(height) {
  let left = 0;
  let right = height.length - 1;
  let best = 0;
  while (left < right) {
    const area = Math.min(height[left], height[right]) * (right - left);
    best = Math.max(best, area);
    if (height[left] < height[right]) left++; // move the shorter side
    else right--;
  }
  return best;
}

// Test cases: PASS means the answer matches the expected output
const check = (got, expected) =>
  console.log(JSON.stringify(got) === JSON.stringify(expected) ? "PASS" : "FAIL", JSON.stringify(got));

check(maxArea([1, 8, 6, 2, 5, 4, 8, 3, 7]), 49);
check(maxArea([1, 1]), 1);

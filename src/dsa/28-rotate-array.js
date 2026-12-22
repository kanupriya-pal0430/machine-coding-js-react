// PROBLEM: Rotate Array by k
// Rotate the array to the right by k steps, in place.
//
// Example:
//   Input:  [1, 2, 3, 4, 5, 6, 7], k = 3
//   Output: [5, 6, 7, 1, 2, 3, 4]
//
// Pattern: Two pointers (reversal trick)
//
// Approach:
//   1. k = k % n, because n rotations is a full circle.
//   2. Reverse the whole array.
//   3. Reverse the first k items, then reverse the rest.
//
// Time:  O(n)
// Space: O(1)

function rotate(nums, k) {
  const n = nums.length;
  if (!n) return nums;
  k = k % n;

  function reverse(left, right) {
    while (left < right) {
      [nums[left], nums[right]] = [nums[right], nums[left]];
      left++;
      right--;
    }
  }

  reverse(0, n - 1); // reverse all
  reverse(0, k - 1); // reverse first k
  reverse(k, n - 1); // reverse the rest
  return nums;
}

// Test cases: PASS means the answer matches the expected output
const check = (got, expected) =>
  console.log(JSON.stringify(got) === JSON.stringify(expected) ? "PASS" : "FAIL", JSON.stringify(got));

check(rotate([1, 2, 3, 4, 5, 6, 7], 3), [5, 6, 7, 1, 2, 3, 4]);
check(rotate([1, 2], 5), [2, 1]);
check(rotate([], 2), []);

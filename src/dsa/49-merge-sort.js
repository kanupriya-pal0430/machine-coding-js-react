// PROBLEM: Merge Sort
// Sort in guaranteed O(n log n) using divide and conquer.
//
// Example:
//   Input:  [5, 2, 8, 1]
//   Output: [1, 2, 5, 8]
//
// Pattern: Divide and conquer
//
// Approach:
//   1. Split the array in half.
//   2. Sort each half recursively.
//   3. Merge the two sorted halves.
//
// Time:  O(n log n) always
// Space: O(n)

function mergeSort(arr) {
  if (arr.length <= 1) return arr;
  const mid = Math.floor(arr.length / 2);
  const left = mergeSort(arr.slice(0, mid));
  const right = mergeSort(arr.slice(mid));

  // merge two sorted arrays
  const result = [];
  let i = 0;
  let j = 0;
  while (i < left.length && j < right.length) {
    if (left[i] <= right[j]) result.push(left[i++]);
    else result.push(right[j++]);
  }
  return result.concat(left.slice(i), right.slice(j));
}

// Test cases: PASS means the answer matches the expected output
const check = (got, expected) =>
  console.log(JSON.stringify(got) === JSON.stringify(expected) ? "PASS" : "FAIL", JSON.stringify(got));

check(mergeSort([5, 2, 8, 1]), [1, 2, 5, 8]);
check(mergeSort([3, 1, 2, 3, 1]), [1, 1, 2, 3, 3]);
check(mergeSort([]), []);

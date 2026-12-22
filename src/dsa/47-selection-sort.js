// PROBLEM: Selection Sort
// Sort by repeatedly selecting the minimum.
//
// Example:
//   Input:  [5, 1, 4, 2]
//   Output: [1, 2, 4, 5]
//
// Pattern: Sorting basics
//
// Approach:
//   1. Find the smallest value in the unsorted part.
//   2. Swap it into the current position and move on.
//
// Time:  O(n²) always
// Space: O(n) for the copy

function selectionSort(nums) {
  const arr = [...nums];
  for (let i = 0; i < arr.length; i++) {
    let min = i;
    for (let j = i + 1; j < arr.length; j++) {
      if (arr[j] < arr[min]) min = j;
    }
    [arr[i], arr[min]] = [arr[min], arr[i]];
  }
  return arr;
}

// Test cases: PASS means the answer matches the expected output
const check = (got, expected) =>
  console.log(JSON.stringify(got) === JSON.stringify(expected) ? "PASS" : "FAIL", JSON.stringify(got));

check(selectionSort([5, 1, 4, 2]), [1, 2, 4, 5]);
check(selectionSort([2, 2, 1]), [1, 2, 2]);

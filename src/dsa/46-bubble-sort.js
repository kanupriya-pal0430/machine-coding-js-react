// PROBLEM: Bubble Sort
// Sort by repeatedly swapping neighbours that are in the wrong order.
//
// Example:
//   Input:  [5, 1, 4, 2]
//   Output: [1, 2, 4, 5]
//
// Pattern: Sorting basics
//
// Approach:
//   1. Each pass moves the largest remaining value to the end.
//   2. If a pass makes no swaps, the array is sorted. Stop early.
//
// Time:  O(n²), O(n) if already sorted
// Space: O(n) for the copy

function bubbleSort(nums) {
  const arr = [...nums];
  for (let end = arr.length - 1; end > 0; end--) {
    let swapped = false;
    for (let i = 0; i < end; i++) {
      if (arr[i] > arr[i + 1]) {
        [arr[i], arr[i + 1]] = [arr[i + 1], arr[i]];
        swapped = true;
      }
    }
    if (!swapped) break; // already sorted
  }
  return arr;
}

// Test cases: PASS means the answer matches the expected output
const check = (got, expected) =>
  console.log(JSON.stringify(got) === JSON.stringify(expected) ? "PASS" : "FAIL", JSON.stringify(got));

check(bubbleSort([5, 1, 4, 2]), [1, 2, 4, 5]);
check(bubbleSort([1, 2, 3]), [1, 2, 3]);
check(bubbleSort([]), []);

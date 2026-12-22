// PROBLEM: Insertion Sort
// Sort the way you arrange playing cards in your hand.
//
// Example:
//   Input:  [5, 1, 4, 2]
//   Output: [1, 2, 4, 5]
//
// Pattern: Sorting basics
//
// Approach:
//   1. Take the next value.
//   2. Shift every bigger value one step right.
//   3. Put the value in the gap.
//
// Time:  O(n²), O(n) on nearly sorted input
// Space: O(n) for the copy

function insertionSort(nums) {
  const arr = [...nums];
  for (let i = 1; i < arr.length; i++) {
    const value = arr[i];
    let j = i - 1;
    while (j >= 0 && arr[j] > value) {
      arr[j + 1] = arr[j]; // shift right
      j--;
    }
    arr[j + 1] = value;
  }
  return arr;
}

// Test cases: PASS means the answer matches the expected output
const check = (got, expected) =>
  console.log(JSON.stringify(got) === JSON.stringify(expected) ? "PASS" : "FAIL", JSON.stringify(got));

check(insertionSort([5, 1, 4, 2]), [1, 2, 4, 5]);
check(insertionSort([1]), [1]);

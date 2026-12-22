// PROBLEM: Merge Intervals
// Merge every overlapping interval.
//
// Example:
//   Input:  [[1, 3], [2, 6], [8, 10], [15, 18]]
//   Output: [[1, 6], [8, 10], [15, 18]]
//
// Pattern: Sort, then one sweep
//
// Approach:
//   1. Sort by start.
//   2. If the next interval starts before the last one ends, they overlap:
//      extend the end.
//   3. Otherwise add it as a new interval.
//
// Time:  O(n log n)
// Space: O(n)

function mergeIntervals(intervals) {
  if (!intervals.length) return [];
  const sorted = [...intervals].sort((a, b) => a[0] - b[0]);
  const result = [[...sorted[0]]];
  for (const [start, end] of sorted.slice(1)) {
    const last = result[result.length - 1];
    if (start <= last[1]) last[1] = Math.max(last[1], end); // overlap
    else result.push([start, end]);
  }
  return result;
}

// Test cases: PASS means the answer matches the expected output
const check = (got, expected) =>
  console.log(JSON.stringify(got) === JSON.stringify(expected) ? "PASS" : "FAIL", JSON.stringify(got));

check(mergeIntervals([[1, 3], [2, 6], [8, 10], [15, 18]]), [[1, 6], [8, 10], [15, 18]]);
check(mergeIntervals([[1, 4], [4, 5]]), [[1, 5]]);
check(mergeIntervals([]), []);

// PROBLEM: Insert Interval
// The intervals are sorted and do not overlap. Insert one new interval and
// merge where needed.
//
// Example:
//   Input:  [[1, 3], [6, 9]], new = [2, 5]
//   Output: [[1, 5], [6, 9]]
//
// Pattern: One sweep in three parts
//
// Approach:
//   1. Copy the intervals that end before the new one starts.
//   2. Merge every overlapping interval into the new one.
//   3. Copy the rest.
//
// Time:  O(n)
// Space: O(n)

function insertInterval(intervals, newInterval) {
  const result = [];
  let [start, end] = newInterval;
  let i = 0;

  while (i < intervals.length && intervals[i][1] < start) result.push(intervals[i++]); // before

  while (i < intervals.length && intervals[i][0] <= end) { // overlapping
    start = Math.min(start, intervals[i][0]);
    end = Math.max(end, intervals[i][1]);
    i++;
  }
  result.push([start, end]);

  while (i < intervals.length) result.push(intervals[i++]); // after
  return result;
}

// Test cases: PASS means the answer matches the expected output
const check = (got, expected) =>
  console.log(JSON.stringify(got) === JSON.stringify(expected) ? "PASS" : "FAIL", JSON.stringify(got));

check(insertInterval([[1, 3], [6, 9]], [2, 5]), [[1, 5], [6, 9]]);
check(insertInterval([[1, 2], [3, 5], [6, 7], [8, 10], [12, 16]], [4, 8]), [[1, 2], [3, 10], [12, 16]]);
check(insertInterval([], [5, 7]), [[5, 7]]);

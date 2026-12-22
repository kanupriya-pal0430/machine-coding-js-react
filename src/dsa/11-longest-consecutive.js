// PROBLEM: Longest Consecutive Sequence
// Find the length of the longest run of consecutive numbers. Their order in
// the array does not matter.
//
// Example:
//   Input:  [100, 4, 200, 1, 3, 2]
//   Output: 4 (1, 2, 3, 4)
//
// Pattern: Set
//
// Approach:
//   1. Put all numbers in a Set.
//   2. Start counting only from numbers where num - 1 is NOT in the Set (a
//      sequence start).
//   3. Count num + 1, num + 2... and keep the longest.
//
// Time:  O(n)
// Space: O(n)

function longestConsecutive(nums) {
  const set = new Set(nums);
  let best = 0;
  for (const num of set) {
    if (set.has(num - 1)) continue; // not a sequence start
    let length = 1;
    while (set.has(num + length)) length++;
    best = Math.max(best, length);
  }
  return best;
}

// Test cases: PASS means the answer matches the expected output
const check = (got, expected) =>
  console.log(JSON.stringify(got) === JSON.stringify(expected) ? "PASS" : "FAIL", JSON.stringify(got));

check(longestConsecutive([100, 4, 200, 1, 3, 2]), 4);
check(longestConsecutive([0, 3, 7, 2, 5, 8, 4, 6, 0, 1]), 9);
check(longestConsecutive([]), 0);

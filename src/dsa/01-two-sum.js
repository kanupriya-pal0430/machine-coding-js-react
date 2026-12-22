// PROBLEM: Two Sum
// Given an array of numbers and a target, return the INDEXES of the two
// numbers that add up to the target.
//
// Example:
//   Input:  nums = [2, 7, 11, 15], target = 9
//   Output: [0, 1]
//
// Pattern: Hash map, because we need O(1) lookup
//
// Approach:
//   1. Walk the array once.
//   2. For each number, needed = target - num.
//   3. If needed is already in the Map, we found the answer. Otherwise save
//      num -> index.
//
// Time:  O(n)
// Space: O(n)

function twoSum(nums, target) {
  const seen = new Map(); // value -> index
  for (let i = 0; i < nums.length; i++) {
    const needed = target - nums[i];
    if (seen.has(needed)) return [seen.get(needed), i];
    seen.set(nums[i], i);
  }
  return [];
}

// Test cases: PASS means the answer matches the expected output
const check = (got, expected) =>
  console.log(JSON.stringify(got) === JSON.stringify(expected) ? "PASS" : "FAIL", JSON.stringify(got));

check(twoSum([2, 7, 11, 15], 9), [0, 1]);
check(twoSum([3, 2, 4], 6), [1, 2]);
check(twoSum([1, 2], 10), []);

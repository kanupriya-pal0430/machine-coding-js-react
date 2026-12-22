// PROBLEM: Detect Cycle (Floyd)
// Check whether a linked list loops back on itself.
//
// Example:
//   Input:  1 -> 2 -> 3 -> back to 2
//   Output: true
//
// Pattern: Fast and slow pointers
//
// Approach:
//   1. slow moves 1 step, fast moves 2.
//   2. In a loop, fast catches up with slow. If they meet, there is a
//      cycle.
//   3. If fast reaches the end, there is none.
//
// Time:  O(n)
// Space: O(1)

// Helpers to build and read linked lists (not part of the answer)
const toList = (arr) => arr.reduceRight((next, val) => ({ val, next }), null);
const toArray = (head) => {
  const out = [];
  while (head) {
    out.push(head.val);
    head = head.next;
  }
  return out;
};

function hasCycle(head) {
  let slow = head;
  let fast = head;
  while (fast && fast.next) {
    slow = slow.next;
    fast = fast.next.next;
    if (slow === fast) return true;
  }
  return false;
}

// Test cases: PASS means the answer matches the expected output
const check = (got, expected) =>
  console.log(JSON.stringify(got) === JSON.stringify(expected) ? "PASS" : "FAIL", JSON.stringify(got));

const looped = toList([1, 2, 3]);
looped.next.next.next = looped.next; // 3 points back to 2
check(hasCycle(looped), true);
check(hasCycle(toList([1, 2, 3])), false);
check(hasCycle(null), false);

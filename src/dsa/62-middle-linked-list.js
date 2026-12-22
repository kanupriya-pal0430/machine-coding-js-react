// PROBLEM: Middle of Linked List
// Return the middle node in one pass. With two middles, return the second.
//
// Example:
//   Input:  1 -> 2 -> 3 -> 4 -> 5
//   Output: node 3
//
// Pattern: Fast and slow pointers
//
// Approach:
//   1. slow moves 1 step, fast moves 2.
//   2. When fast reaches the end, slow is in the middle.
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

function middleNode(head) {
  let slow = head;
  let fast = head;
  while (fast && fast.next) {
    slow = slow.next;
    fast = fast.next.next;
  }
  return slow;
}

// Test cases: PASS means the answer matches the expected output
const check = (got, expected) =>
  console.log(JSON.stringify(got) === JSON.stringify(expected) ? "PASS" : "FAIL", JSON.stringify(got));

check(middleNode(toList([1, 2, 3, 4, 5])).val, 3);
check(middleNode(toList([1, 2, 3, 4, 5, 6])).val, 4);

// PROBLEM: Remove Nth Node From End
// Delete the nth node counted from the END, in one pass.
//
// Example:
//   Input:  1 -> 2 -> 3 -> 4 -> 5, n = 2
//   Output: 1 -> 2 -> 3 -> 5
//
// Pattern: Fast and slow pointers with a gap
//
// Approach:
//   1. Move fast n steps ahead.
//   2. Move both until fast is at the last node. Slow is now just before
//      the node to remove.
//   3. A dummy node handles removing the head.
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

function removeNthFromEnd(head, n) {
  const dummy = { next: head };
  let fast = dummy;
  let slow = dummy;
  for (let i = 0; i < n; i++) fast = fast.next; // make a gap of n
  while (fast.next) {
    fast = fast.next;
    slow = slow.next;
  }
  slow.next = slow.next.next; // skip the node
  return dummy.next;
}

// Test cases: PASS means the answer matches the expected output
const check = (got, expected) =>
  console.log(JSON.stringify(got) === JSON.stringify(expected) ? "PASS" : "FAIL", JSON.stringify(got));

check(toArray(removeNthFromEnd(toList([1, 2, 3, 4, 5]), 2)), [1, 2, 3, 5]);
check(toArray(removeNthFromEnd(toList([1]), 1)), []);
check(toArray(removeNthFromEnd(toList([1, 2]), 2)), [2]);

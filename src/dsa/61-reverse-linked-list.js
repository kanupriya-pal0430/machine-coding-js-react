// PROBLEM: Reverse Linked List
// Reverse a singly linked list.
//
// Example:
//   Input:  1 -> 2 -> 3
//   Output: 3 -> 2 -> 1
//
// Pattern: Linked list pointers
//
// Approach:
//   1. Walk with prev and curr.
//   2. Save curr.next, point curr back to prev, then move both forward.
//   3. At the end, prev is the new head.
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

function reverseList(head) {
  let prev = null;
  let curr = head;
  while (curr) {
    const next = curr.next; // save
    curr.next = prev; // flip
    prev = curr; // move forward
    curr = next;
  }
  return prev;
}

// Test cases: PASS means the answer matches the expected output
const check = (got, expected) =>
  console.log(JSON.stringify(got) === JSON.stringify(expected) ? "PASS" : "FAIL", JSON.stringify(got));

check(toArray(reverseList(toList([1, 2, 3]))), [3, 2, 1]);
check(toArray(reverseList(toList([1]))), [1]);
check(toArray(reverseList(null)), []);

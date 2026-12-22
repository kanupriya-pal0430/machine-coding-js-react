// PROBLEM: Merge Two Sorted Lists
// Merge two sorted linked lists into one sorted list.
//
// Example:
//   Input:  1 -> 3 -> 5, 2 -> 4
//   Output: 1 -> 2 -> 3 -> 4 -> 5
//
// Pattern: Linked list pointers with a dummy node
//
// Approach:
//   1. Start from a dummy node.
//   2. Attach the smaller front node and move forward.
//   3. Attach whatever is left.
//
// Time:  O(n + m)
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

function mergeTwoLists(a, b) {
  const dummy = { next: null };
  let tail = dummy;
  while (a && b) {
    if (a.val <= b.val) {
      tail.next = a;
      a = a.next;
    } else {
      tail.next = b;
      b = b.next;
    }
    tail = tail.next;
  }
  tail.next = a || b; // the rest
  return dummy.next;
}

// Test cases: PASS means the answer matches the expected output
const check = (got, expected) =>
  console.log(JSON.stringify(got) === JSON.stringify(expected) ? "PASS" : "FAIL", JSON.stringify(got));

check(toArray(mergeTwoLists(toList([1, 3, 5]), toList([2, 4]))), [1, 2, 3, 4, 5]);
check(toArray(mergeTwoLists(null, toList([1]))), [1]);

// PROBLEM: Implement Queue
// Build a queue: First In, First Out, with enqueue and dequeue. Like a line
// at a counter.
//
// Example:
//   Input:  enqueue(1), enqueue(2), dequeue()
//   Output: 1, then peek() is 2
//
// Pattern: Queue
//
// Approach:
//   1. Use an array plus a head index.
//   2. Dequeue reads items[head] and moves head forward. No shift().
//
// Time:  O(1) per operation
// Space: O(n)

class Queue {
  constructor() {
    this.items = [];
    this.head = 0; // index of the front item
  }
  enqueue(value) {
    this.items.push(value);
  }
  dequeue() {
    if (this.isEmpty()) return undefined;
    return this.items[this.head++];
  }
  peek() {
    return this.items[this.head];
  }
  isEmpty() {
    return this.head >= this.items.length;
  }
  size() {
    return this.items.length - this.head;
  }
}

// Test cases: PASS means the answer matches the expected output
const check = (got, expected) =>
  console.log(JSON.stringify(got) === JSON.stringify(expected) ? "PASS" : "FAIL", JSON.stringify(got));

const q = new Queue();
q.enqueue(1);
q.enqueue(2);
check(q.dequeue(), 1);
check(q.peek(), 2);
check(q.size(), 1);
q.dequeue();
check(q.dequeue(), undefined);

// PROBLEM: Queue Using Two Stacks
// Build a queue using only two stacks.
//
// Example:
//   Input:  enqueue(1), enqueue(2), dequeue()
//   Output: 1
//
// Pattern: Two stacks
//
// Approach:
//   1. New items go into the in stack.
//   2. To dequeue: if the out stack is empty, move everything from in to
//      out. This reverses the order.
//   3. Then pop from out.
//
// Time:  O(1) amortized
// Space: O(n)

class QueueUsingStacks {
  constructor() {
    this.in = [];
    this.out = [];
  }
  enqueue(x) {
    this.in.push(x);
  }
  move() {
    if (this.out.length) return;
    while (this.in.length) this.out.push(this.in.pop()); // reverse the order
  }
  dequeue() {
    this.move();
    return this.out.pop();
  }
  peek() {
    this.move();
    return this.out[this.out.length - 1];
  }
}

// Test cases: PASS means the answer matches the expected output
const check = (got, expected) =>
  console.log(JSON.stringify(got) === JSON.stringify(expected) ? "PASS" : "FAIL", JSON.stringify(got));

const q = new QueueUsingStacks();
q.enqueue(1);
q.enqueue(2);
q.enqueue(3);
check(q.dequeue(), 1);
q.enqueue(4);
check(q.dequeue(), 2);
check(q.peek(), 3);

// PROBLEM: Implement Stack
// Build a stack: Last In, First Out, with push, pop and peek. Like a pile
// of plates.
//
// Example:
//   Input:  push(1), push(2), pop()
//   Output: 2, then peek() is 1
//
// Pattern: Stack
//
// Approach:
//   1. Wrap an array. Its push and pop already work at the end, like a
//      stack.
//
// Time:  O(1) per operation
// Space: O(n)

class Stack {
  constructor() {
    this.items = [];
  }
  push(value) {
    this.items.push(value);
  }
  pop() {
    return this.items.pop();
  }
  peek() {
    return this.items[this.items.length - 1];
  }
  isEmpty() {
    return this.items.length === 0;
  }
  size() {
    return this.items.length;
  }
}

// Test cases: PASS means the answer matches the expected output
const check = (got, expected) =>
  console.log(JSON.stringify(got) === JSON.stringify(expected) ? "PASS" : "FAIL", JSON.stringify(got));

const s = new Stack();
s.push(1);
s.push(2);
check(s.pop(), 2);
check(s.peek(), 1);
check(s.size(), 1);
check(s.isEmpty(), false);

// PROBLEM: Min Stack
// Build a stack that can also return its MINIMUM in O(1).
//
// Example:
//   Input:  push(3), push(1), push(2)
//   Output: getMin() = 1. After two pops, getMin() = 3
//
// Pattern: Two stacks
//
// Approach:
//   1. Keep a second stack mins. Each entry is the minimum at that depth.
//   2. Push and pop both stacks together. getMin is the top of mins.
//
// Time:  O(1) per operation
// Space: O(n)

class MinStack {
  constructor() {
    this.stack = [];
    this.mins = [];
  }
  push(x) {
    this.stack.push(x);
    const currentMin = this.mins.length ? this.mins[this.mins.length - 1] : x;
    this.mins.push(Math.min(x, currentMin));
  }
  pop() {
    this.mins.pop();
    return this.stack.pop();
  }
  top() {
    return this.stack[this.stack.length - 1];
  }
  getMin() {
    return this.mins[this.mins.length - 1];
  }
}

// Test cases: PASS means the answer matches the expected output
const check = (got, expected) =>
  console.log(JSON.stringify(got) === JSON.stringify(expected) ? "PASS" : "FAIL", JSON.stringify(got));

const s = new MinStack();
s.push(3);
s.push(1);
s.push(2);
check(s.getMin(), 1);
s.pop();
s.pop();
check(s.getMin(), 3);
check(s.top(), 3);

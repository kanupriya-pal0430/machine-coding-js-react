// PROBLEM: Deep Equal
// Given two values `a` and `b`, return true if they are deeply equal:
// same type, same keys, and every key has a deeply equal value.
//
// Example 1:
//   Input:  a = { a: 1, b: { c: 2 } }, b = { a: 1, b: { c: 2 } }
//   Output: true
//
// Example 2:
//   Input:  a = { a: 1 }, b = { a: 2 }
//   Output: false
//
// Example 3:
//   Input:  a = [], b = {}
//   Output: false   (an array and an object are different types)
//
// Constraints:
//   - Values can be primitives, null, arrays, plain objects and Dates
//   - NaN is equal to NaN
//   - Two Dates are equal if they have the same time
//   - Key order does not matter
//
// Approach (recursion):
//   1. If Object.is(a, b), they are equal. This also handles NaN.
//   2. If either one is not an object, they are not equal.
//   3. Different constructors (Array vs Object vs Date) are not equal.
//   4. Dates: compare getTime().
//   5. Same number of keys, and every key of a exists in b with a deeply
//      equal value.
//
// Time:  O(n), every key is compared once (n = keys at all levels)
// Space: O(d) for the recursion stack (d = nesting depth)

function deepEqual(a, b) {
  if (Object.is(a, b)) return true;
  if (a === null || b === null || typeof a !== "object" || typeof b !== "object") return false;
  if (a.constructor !== b.constructor) return false;
  if (a instanceof Date) return a.getTime() === b.getTime();

  const keysA = Object.keys(a);
  const keysB = Object.keys(b);
  if (keysA.length !== keysB.length) return false;

  return keysA.every((key) => Object.hasOwn(b, key) && deepEqual(a[key], b[key]));
}

// Test cases: PASS means the answer matches the expected output
const check = (got, expected) =>
  console.log(JSON.stringify(got) === JSON.stringify(expected) ? "PASS" : "FAIL", JSON.stringify(got));

check(deepEqual({ a: 1, b: { c: 2 } }, { a: 1, b: { c: 2 } }), true);
check(deepEqual({ a: 1 }, { a: 2 }), false);
check(deepEqual([], {}), false);
check(deepEqual([1, [2, 3]], [1, [2, 3]]), true);
check(deepEqual({ x: 1, y: 2 }, { y: 2, x: 1 }), true); // key order does not matter
check(deepEqual({ a: 1 }, { a: 1, b: undefined }), false);
check(deepEqual(NaN, NaN), true);
check(deepEqual(new Date(2026, 0, 1), new Date(2026, 0, 1)), true);
check(deepEqual(null, {}), false);

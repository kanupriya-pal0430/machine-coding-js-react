// PROBLEM: Deep Clone
// Given a value, return a deep copy of it. Changing the copy, at any level,
// must never change the original. Do not use structuredClone or JSON.
//
// Example 1:
//   Input:  { name: "Kabir", address: { city: "Delhi" } }
//   Output: a new object with a new `address` object inside it
//
// Example 2:
//   Input:  [1, [2, 3], { a: 4 }]
//   Output: [1, [2, 3], { a: 4 }], where every inner array and object is new
//
// Example 3:
//   Input:  const obj = { a: 1 }; obj.self = obj;   (circular reference)
//   Output: a copy whose `self` points to the copy, not to the original
//
// Constraints:
//   - Values can be primitives, null, arrays, plain objects and Dates
//   - The input can contain circular references
//
// Approach (recursion + Map for visited objects):
//   Primitives are returned as they are. A Date becomes a new Date.
//   For arrays and objects, make an empty copy, save it in a Map
//   (original -> copy) BEFORE going deeper, then clone every key.
//   If we meet an object that is already in the Map, return its copy.
//   This is what stops infinite recursion on circular references.
//
// Time:  O(n), every value is copied once (n = values at all levels)
// Space: O(n) for the Map and the copy, plus O(d) recursion stack

function deepClone(value, seen = new Map()) {
  if (value === null || typeof value !== "object") return value;
  if (value instanceof Date) return new Date(value);
  if (seen.has(value)) return seen.get(value);

  const copy = Array.isArray(value) ? [] : {};
  seen.set(value, copy);
  for (const key of Object.keys(value)) copy[key] = deepClone(value[key], seen);
  return copy;
}

// Test cases: PASS means the answer matches the expected output
const check = (got, expected) =>
  console.log(JSON.stringify(got) === JSON.stringify(expected) ? "PASS" : "FAIL", JSON.stringify(got));

const person = { name: "Kabir", address: { city: "Delhi" } };
const personCopy = deepClone(person);
personCopy.address.city = "Mumbai";
check(personCopy.address !== person.address, true); // nested object is new
check(person.address.city, "Delhi"); // original is not changed

const list = [1, [2, 3], { a: 4 }];
const listCopy = deepClone(list);
check(listCopy[1] !== list[1] && listCopy[2].a === 4, true); // arrays copied deeply

const circular = { a: 1 };
circular.self = circular;
const circularCopy = deepClone(circular);
check(circularCopy.self === circularCopy, true); // points to the copy

const date = new Date(2026, 0, 1);
const dateCopy = deepClone(date);
check(dateCopy !== date && dateCopy.getTime() === date.getTime(), true);

check(deepClone(5), 5);
check(deepClone(null), null);

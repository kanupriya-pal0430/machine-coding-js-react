// PROBLEM: Flatten Object
// Given a nested object `obj`, return a new object with only one level.
// Each key is the full path to a value, with the keys joined by ".".
//
// Example 1:
//   Input:  { a: { b: 1, c: { d: 2 } }, e: 3 }
//   Output: { "a.b": 1, "a.c.d": 2, "e": 3 }
//
// Example 2:
//   Input:  { user: { tags: ["x", "y"], age: null } }
//   Output: { "user.tags": ["x", "y"], "user.age": null }
//
// Example 3:
//   Input:  { a: {}, b: 1 }
//   Output: { "a": {}, "b": 1 }
//
// Constraints:
//   - Values can be primitives, null, arrays or plain objects
//   - Arrays and null are values, not objects to go into
//   - An empty nested object is kept as {} so no key is lost
//
// Approach (recursion with a prefix):
//   For each key, build its path (prefix + "." + key). If the value is a
//   non-empty plain object, recurse with that path as the new prefix.
//   Otherwise save the value under the path.
//
// Time:  O(n), every key is visited once (n = keys at all levels)
// Space: O(d) for the recursion stack (d = nesting depth), plus the output

function flattenObject(obj, prefix = "", result = {}) {
  for (const key of Object.keys(obj)) {
    const value = obj[key];
    const path = prefix ? `${prefix}.${key}` : key;

    const isObject = value !== null && typeof value === "object" && !Array.isArray(value);
    if (isObject && Object.keys(value).length > 0) {
      flattenObject(value, path, result);
    } else {
      result[path] = value;
    }
  }
  return result;
}

// Test cases: PASS means the answer matches the expected output
const check = (got, expected) =>
  console.log(JSON.stringify(got) === JSON.stringify(expected) ? "PASS" : "FAIL", JSON.stringify(got));

check(flattenObject({ a: { b: 1, c: { d: 2 } }, e: 3 }), { "a.b": 1, "a.c.d": 2, e: 3 });
check(flattenObject({ user: { tags: ["x", "y"], age: null } }), { "user.tags": ["x", "y"], "user.age": null });
check(flattenObject({ a: {}, b: 1 }), { a: {}, b: 1 });
check(flattenObject({}), {});

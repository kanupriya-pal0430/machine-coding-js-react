// PROBLEM: Isomorphic Strings
// Two strings are isomorphic if each character of s can be replaced by one
// fixed character to get t (egg -> add works, foo -> bar does not). Check
// it.
//
// Example 1:
//   Input:  "egg", "add"
//   Output: true
//
// Example 2:
//   Input:  "foo", "bar"
//   Output: false
//
// Pattern: Hash map, in both directions
//
// Approach:
//   1. Walk both strings together.
//   2. Keep two maps: s -> t and t -> s.
//   3. If a character breaks an existing mapping in either map, return
//      false.
//
// Time:  O(n)
// Space: O(k)

function isIsomorphic(s, t) {
  if (s.length !== t.length) return false;
  const st = new Map();
  const ts = new Map();
  for (let i = 0; i < s.length; i++) {
    if (st.has(s[i]) && st.get(s[i]) !== t[i]) return false;
    if (ts.has(t[i]) && ts.get(t[i]) !== s[i]) return false;
    st.set(s[i], t[i]);
    ts.set(t[i], s[i]);
  }
  return true;
}

// Test cases: PASS means the answer matches the expected output
const check = (got, expected) =>
  console.log(JSON.stringify(got) === JSON.stringify(expected) ? "PASS" : "FAIL", JSON.stringify(got));

check(isIsomorphic("egg", "add"), true);
check(isIsomorphic("foo", "bar"), false);
check(isIsomorphic("badc", "baba"), false);

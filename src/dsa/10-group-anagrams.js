// PROBLEM: Group Anagrams
// Group the words that are anagrams of each other.
//
// Example:
//   Input:  ["eat", "tea", "tan", "ate", "nat", "bat"]
//   Output: [["eat", "tea", "ate"], ["tan", "nat"], ["bat"]]
//
// Pattern: Hash map, with a key for each group
//
// Approach:
//   1. Sort the letters of each word. That sorted string is the group key
//      (eat, tea, ate all become aet).
//   2. Push the word into map[key].
//   3. Return all the groups.
//
// Time:  O(n * m log m), m = word length
// Space: O(n * m)

function groupAnagrams(words) {
  const groups = new Map();
  for (const word of words) {
    const key = [...word].sort().join(""); // sorted letters
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push(word);
  }
  return [...groups.values()];
}

// Test cases: PASS means the answer matches the expected output
const check = (got, expected) =>
  console.log(JSON.stringify(got) === JSON.stringify(expected) ? "PASS" : "FAIL", JSON.stringify(got));

check(groupAnagrams(["eat", "tea", "tan", "ate", "nat", "bat"]), [["eat", "tea", "ate"], ["tan", "nat"], ["bat"]]);
check(groupAnagrams([]), []);

// PROBLEM: Maximum Depth
// Return the number of nodes on the longest path from the root to a leaf.
//
// Example:
//   Input:  [3, 9, 20, null, null, 15, 7]
//   Output: 3
//
// Pattern: DFS with recursion
//
// Approach:
//   1. An empty tree has depth 0.
//   2. Otherwise depth = 1 + the bigger depth of the two children.
//
// Time:  O(n)
// Space: O(h)

// Helper: build a tree from a level-order array like [3, 9, 20, null, null, 15, 7]
// (not part of the answer)
function toTree(values) {
  if (!values.length || values[0] === null) return null;
  const node = (val) => ({ val, left: null, right: null });
  const root = node(values[0]);
  const queue = [root];
  let i = 1;
  for (const current of queue) {
    if (i >= values.length) break;
    if (values[i] !== null) queue.push((current.left = node(values[i])));
    i++;
    if (i < values.length && values[i] !== null) queue.push((current.right = node(values[i])));
    i++;
  }
  return root;
}

function maxDepth(root) {
  if (!root) return 0;
  return 1 + Math.max(maxDepth(root.left), maxDepth(root.right));
}

// Test cases: PASS means the answer matches the expected output
const check = (got, expected) =>
  console.log(JSON.stringify(got) === JSON.stringify(expected) ? "PASS" : "FAIL", JSON.stringify(got));

check(maxDepth(toTree([3, 9, 20, null, null, 15, 7])), 3);
check(maxDepth(toTree([1, null, 2])), 2);
check(maxDepth(null), 0);

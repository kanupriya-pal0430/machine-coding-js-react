// PROBLEM: Lowest Common Ancestor
// Find the LOWEST node that has both p and q below it. A node counts as its
// own ancestor.
//
// Example:
//   Input:  [3, 5, 1, 6, 2, 0, 8, null, null, 7, 4], p = 5, q = 1
//   Output: 3
//
// Pattern: DFS with recursion
//
// Approach:
//   1. If the node is null, p or q, return it.
//   2. Search both subtrees.
//   3. If both sides found something, this node is the answer. Otherwise
//      pass up the side that found one.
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

function lowestCommonAncestor(root, p, q) {
  if (!root || root === p || root === q) return root;
  const left = lowestCommonAncestor(root.left, p, q);
  const right = lowestCommonAncestor(root.right, p, q);
  if (left && right) return root; // p and q are on different sides
  return left || right;
}

// Test cases: PASS means the answer matches the expected output
const check = (got, expected) =>
  console.log(JSON.stringify(got) === JSON.stringify(expected) ? "PASS" : "FAIL", JSON.stringify(got));

// Helper: find a node by its value
const find = (node, val) => !node ? null : node.val === val ? node : find(node.left, val) || find(node.right, val);

const root = toTree([3, 5, 1, 6, 2, 0, 8, null, null, 7, 4]);
check(lowestCommonAncestor(root, find(root, 5), find(root, 1)).val, 3);
check(lowestCommonAncestor(root, find(root, 5), find(root, 4)).val, 5);
check(lowestCommonAncestor(root, find(root, 7), find(root, 4)).val, 2);

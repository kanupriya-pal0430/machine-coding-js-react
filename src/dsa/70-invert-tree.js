// PROBLEM: Invert Binary Tree
// Mirror the tree: swap the left and right child of every node.
//
// Example:
//   Input:  [4, 2, 7, 1, 3, 6, 9]
//   Output: [4, 7, 2, 9, 6, 3, 1]
//
// Pattern: DFS with recursion
//
// Approach:
//   1. At each node, swap its two children.
//   2. Then invert both children recursively.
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

function invertTree(root) {
  if (!root) return null;
  [root.left, root.right] = [root.right, root.left];
  invertTree(root.left);
  invertTree(root.right);
  return root;
}

// Test cases: PASS means the answer matches the expected output
const check = (got, expected) =>
  console.log(JSON.stringify(got) === JSON.stringify(expected) ? "PASS" : "FAIL", JSON.stringify(got));

// Helper: read the tree level by level, to compare
const values = (root) => {
  const out = [];
  const queue = root ? [root] : [];
  for (const node of queue) {
    out.push(node.val);
    if (node.left) queue.push(node.left);
    if (node.right) queue.push(node.right);
  }
  return out;
};

check(values(invertTree(toTree([4, 2, 7, 1, 3, 6, 9]))), [4, 7, 2, 9, 6, 3, 1]);
check(values(invertTree(toTree([2, 1, 3]))), [2, 3, 1]);
check(invertTree(null), null);

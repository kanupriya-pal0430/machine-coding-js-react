// PROBLEM: DFS (Preorder)
// Visit every node depth-first. Preorder means: node, then left subtree,
// then right subtree.
//
// Example:
//   Input:  [1, 2, 3, 4, 5]
//   Output: [1, 2, 4, 5, 3]
//
// Pattern: DFS with recursion
//
// Approach:
//   1. Visit a node: save its value, then visit left, then visit right.
//   2. Move the save line to get inorder (middle) or postorder (last).
//
// Time:  O(n)
// Space: O(h), h = tree height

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

function dfs(root) {
  const result = [];
  function visit(node) {
    if (!node) return;
    result.push(node.val); // node, left, right
    visit(node.left);
    visit(node.right);
  }
  visit(root);
  return result;
}

// Test cases: PASS means the answer matches the expected output
const check = (got, expected) =>
  console.log(JSON.stringify(got) === JSON.stringify(expected) ? "PASS" : "FAIL", JSON.stringify(got));

check(dfs(toTree([1, 2, 3, 4, 5])), [1, 2, 4, 5, 3]);
check(dfs(toTree([])), []);

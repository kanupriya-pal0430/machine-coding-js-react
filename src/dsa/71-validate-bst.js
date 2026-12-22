// PROBLEM: Validate BST
// BST rule: everything in the left subtree < node < everything in the right
// subtree. Check the tree follows it.
//
// Example 1:
//   Input:  [2, 1, 3]
//   Output: true
//
// Example 2:
//   Input:  [5, 1, 4, null, null, 3, 6]
//   Output: false
//
// Pattern: DFS with a range
//
// Approach:
//   1. Pass a (min, max) range down the tree. Each node must fit inside it.
//   2. Going left: max becomes the node's value. Going right: min becomes
//      the node's value.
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

function isValidBST(root) {
  function validate(node, min, max) {
    if (!node) return true;
    if (node.val <= min || node.val >= max) return false;
    return validate(node.left, min, node.val) && validate(node.right, node.val, max);
  }
  return validate(root, -Infinity, Infinity);
}

// Test cases: PASS means the answer matches the expected output
const check = (got, expected) =>
  console.log(JSON.stringify(got) === JSON.stringify(expected) ? "PASS" : "FAIL", JSON.stringify(got));

check(isValidBST(toTree([2, 1, 3])), true);
check(isValidBST(toTree([5, 1, 4, null, null, 3, 6])), false);
check(isValidBST(toTree([5, 4, 6, null, null, 3, 7])), false); // 3 is right of 5
check(isValidBST(null), true);

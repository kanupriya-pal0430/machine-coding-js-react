// PROBLEM: Level Order Traversal
// BFS, but group the values of each level in their own array.
//
// Example:
//   Input:  [3, 9, 20, null, null, 15, 7]
//   Output: [[3], [9, 20], [15, 7]]
//
// Pattern: BFS with a queue
//
// Approach:
//   1. Before each level, note how many nodes are in the queue.
//   2. Process exactly that many into one array. Their children make the
//      next level.
//
// Time:  O(n)
// Space: O(w)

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

function levelOrder(root) {
  if (!root) return [];
  const result = [];
  const queue = [root];
  let head = 0;
  while (head < queue.length) {
    const size = queue.length - head; // nodes in this level
    const level = [];
    for (let i = 0; i < size; i++) {
      const node = queue[head++];
      level.push(node.val);
      if (node.left) queue.push(node.left);
      if (node.right) queue.push(node.right);
    }
    result.push(level);
  }
  return result;
}

// Test cases: PASS means the answer matches the expected output
const check = (got, expected) =>
  console.log(JSON.stringify(got) === JSON.stringify(expected) ? "PASS" : "FAIL", JSON.stringify(got));

check(levelOrder(toTree([3, 9, 20, null, null, 15, 7])), [[3], [9, 20], [15, 7]]);
check(levelOrder(toTree([1])), [[1]]);
check(levelOrder(null), []);

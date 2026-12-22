// PROBLEM: BFS
// Visit the nodes level by level, left to right.
//
// Example:
//   Input:  [1, 2, 3, 4, 5]
//   Output: [1, 2, 3, 4, 5]
//
// Pattern: BFS with a queue
//
// Approach:
//   1. Start with the root in a queue.
//   2. Take a node from the front, save it, and add its children to the
//      back.
//   3. Use a head index instead of shift().
//
// Time:  O(n)
// Space: O(w), w = widest level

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

function bfs(root) {
  if (!root) return [];
  const result = [];
  const queue = [root];
  let head = 0;
  while (head < queue.length) {
    const node = queue[head++];
    result.push(node.val);
    if (node.left) queue.push(node.left);
    if (node.right) queue.push(node.right);
  }
  return result;
}

// Test cases: PASS means the answer matches the expected output
const check = (got, expected) =>
  console.log(JSON.stringify(got) === JSON.stringify(expected) ? "PASS" : "FAIL", JSON.stringify(got));

check(bfs(toTree([1, 2, 3, 4, 5])), [1, 2, 3, 4, 5]);
check(bfs(toTree([3, 9, 20, null, null, 15, 7])), [3, 9, 20, 15, 7]);
check(bfs(null), []);

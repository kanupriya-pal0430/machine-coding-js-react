// Run only "limit" tasks at the same time.
// Each worker runs one task, then picks the next one, until none are left.
async function runWithLimit(tasks, limit) {
  const result = [];
  let next = 0; // index of the next task, shared by all workers

  const worker = async () => {
    while (next < tasks.length) {
      const i = next++; // take a task number
      result[i] = await tasks[i](); // run it and wait until it finishes
    }
  };

  // start "limit" workers and wait until all of them finish
  await Promise.all(Array.from({ length: limit }, worker));
  return result;
}

// Test: 5 tasks, 2 at a time
// makeTask("A") does not run anything. It returns a function that runs later
const makeTask = (name) => () =>
  new Promise((resolve) => {
    console.log("start", name);
    setTimeout(() => {
      console.log("end", name);
      resolve(name);
    }, 300);
  });

runWithLimit(["A", "B", "C", "D", "E"].map(makeTask), 2).then(console.log);

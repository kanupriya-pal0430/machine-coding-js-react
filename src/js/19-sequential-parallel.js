// A fake API call that finishes after "ms" milliseconds
const fakeApi = (name, ms) => () =>
  new Promise((resolve) => setTimeout(() => resolve(name), ms));

// Sequential: one after another. Total time = sum of all
async function runSequential(tasks) {
  const results = [];
  for (const task of tasks) {
    results.push(await task()); // wait before starting the next one
  }
  return results;
}

// Parallel: all at once. Total time = the slowest one
function runParallel(tasks) {
  return Promise.all(tasks.map((task) => task())); // start all, wait for all
}

// Test
const tasks = [fakeApi("A", 300), fakeApi("B", 200), fakeApi("C", 100)];

async function test() {
  let start = Date.now();
  const one = await runSequential(tasks);
  console.log("sequential", one, Date.now() - start, "ms"); // about 600ms

  start = Date.now();
  const all = await runParallel(tasks);
  console.log("parallel", all, Date.now() - start, "ms"); // about 300ms
}
test();

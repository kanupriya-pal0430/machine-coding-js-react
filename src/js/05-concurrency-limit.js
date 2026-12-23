async function runWithLimit(tasks, limit) {
  const result = [];
  let next = 0;

  const worker = async () => {
    while (next < tasks.length) {
      const i = next++;
      result[i] = await tasks[i](); 
    }
  };

  await Promise.all(Array.from({ length: limit }, worker));
  return result;
}

const makeTask = (name) => () =>
  new Promise((resolve) => {
    console.log("start", name);
    setTimeout(() => {
      console.log("end", name);
      resolve(name);
    }, 300);
  });

runWithLimit(["A", "B", "C", "D", "E"].map(makeTask), 2).then(console.log);

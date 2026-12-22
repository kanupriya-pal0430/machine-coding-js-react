// Promise.all: wait for ALL. If one fails, everything fails
function promiseAll(promises) {
  return new Promise((resolve, reject) => {
    const result = [];
    let done = 0;
    if (promises.length === 0) resolve([]);

    promises.forEach((p, i) => {
      Promise.resolve(p) // also works for normal values like 5
        .then((value) => {
          result[i] = value; // same index as input, so order stays
          done++;
          if (done === promises.length) resolve(result);
        })
        .catch(reject); // one fails = all fail
    });
  });
}

// Test
const slow = new Promise((r) => setTimeout(() => r("slow"), 300));
promiseAll([slow, Promise.resolve("fast"), 5]).then(console.log); // ["slow", "fast", 5]
promiseAll([slow, Promise.reject("error")]).catch(console.log); // error

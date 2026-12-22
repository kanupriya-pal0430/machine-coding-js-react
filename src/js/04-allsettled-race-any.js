// allSettled: wait for ALL and report each one. Never rejects
function promiseAllSettled(promises) {
  return new Promise((resolve) => {
    const result = [];
    let done = 0;
    if (promises.length === 0) resolve([]);

    promises.forEach((p, i) => {
      Promise.resolve(p)
        .then((value) => {
          result[i] = { status: "fulfilled", value };
        })
        .catch((reason) => {
          result[i] = { status: "rejected", reason };
        })
        .finally(() => {
          done++;
          if (done === promises.length) resolve(result);
        });
    });
  });
}

// race: the FIRST one to finish wins, pass or fail
function promiseRace(promises) {
  return new Promise((resolve, reject) => {
    promises.forEach((p) => {
      Promise.resolve(p).then(resolve, reject); // a promise settles only once
    });
  });
}

// any: the first one to PASS wins. Rejects only if ALL fail
function promiseAny(promises) {
  return new Promise((resolve, reject) => {
    const errors = [];
    let failed = 0;
    if (promises.length === 0) reject(new AggregateError([]));

    promises.forEach((p, i) => {
      Promise.resolve(p)
        .then(resolve)
        .catch((error) => {
          errors[i] = error;
          failed++;
          if (failed === promises.length) reject(new AggregateError(errors));
        });
    });
  });
}

// Test
const pass = (ms) => new Promise((r) => setTimeout(() => r("pass"), ms));
const fail = (ms) => new Promise((_, r) => setTimeout(() => r("fail"), ms));

promiseAllSettled([pass(50), fail(10)]).then((r) => console.log("allSettled", r));
promiseRace([pass(50), fail(10)]).catch((e) => console.log("race", e)); // fail came first
promiseAny([pass(50), fail(10)]).then((r) => console.log("any", r)); // waits for pass

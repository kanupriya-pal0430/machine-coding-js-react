// once: run fn only on the FIRST call. Later calls return the same result
function once(fn) {
  let called = false; // has fn run yet?
  let result; // saved result of the first call

  return function (...args) {
    if (!called) {
      called = true;
      result = fn.apply(this, args);
    }
    return result;
  };
}

// Test
const init = once(() => {
  console.log("init ran");
  return "ready";
});
console.log(init()); // init ran, ready
console.log(init()); // ready (fn does not run again)

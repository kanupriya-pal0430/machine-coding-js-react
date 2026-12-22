// memoize: same arguments again? Return the saved result
function memoize(fn) {
  const cache = new Map();

  return function (...args) {
    const key = JSON.stringify(args); // [5] -> "[5]"
    if (!cache.has(key)) cache.set(key, fn(...args)); // first time: calculate
    return cache.get(key);
  };
}

// Test
const square = memoize((n) => {
  console.log("calculating", n);
  return n * n;
});
console.log(square(5));
console.log(square(5)); // not calculated again

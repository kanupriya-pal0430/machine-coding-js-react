function memoize(fn) {
  const cache = {};
  return (...args) => {
    const key = JSON.stringify(args);
    if (!(key in cache)) cache[key] = fn(...args);
    return cache[key];
  };
}

const square = memoize((n) => {
  console.log("calculating");
  return n * n;
});

console.log(square(5)); // calculating, 25
console.log(square(5)); // 25

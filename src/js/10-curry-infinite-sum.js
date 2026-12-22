// curry: keep collecting arguments until we have all of them
function curry(fn) {
  return function curried(...args) {
    if (args.length >= fn.length) return fn(...args); // got all, run it
    return (...more) => curried(...args, ...more); // not yet, collect more
  };
}

// infinite sum: keep adding until an empty () comes
function sum(a) {
  return function (b) {
    if (b === undefined) return a; // empty () = return the total
    return sum(a + b);
  };
}

// Test
const add = curry((a, b, c) => a + b + c);
console.log(add(1)(2)(3)); // 6
console.log(add(1, 2)(3)); // 6
console.log(sum(1)(2)(3)()); // 6

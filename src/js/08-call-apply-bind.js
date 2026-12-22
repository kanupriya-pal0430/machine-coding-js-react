// Trick: put the function on the object for a moment.
// obj.fn() runs with this = obj
Function.prototype.myCall = function (obj, ...args) {
  obj = obj || globalThis;
  const key = Symbol(); // unique key, never clashes with obj's own keys
  obj[key] = this; // "this" here is the function
  const result = obj[key](...args);
  delete obj[key];
  return result;
};

// apply: same as call, but arguments come as an array
Function.prototype.myApply = function (obj, args = []) {
  return this.myCall(obj, ...args);
};

// bind: does not run now. Returns a function that runs later
Function.prototype.myBind = function (obj, ...args) {
  const fn = this;
  return function (...more) {
    return fn.myCall(obj, ...args, ...more);
  };
};

// Test
function greet(a, b) {
  return `${a} ${this.name}${b}`;
}
const user = { name: "Meera" };
console.log(greet.myCall(user, "Hi", "!"));
console.log(greet.myApply(user, ["Hello", "."]));
console.log(greet.myBind(user, "Hey")("?"));

Function.prototype.myCall = function (obj, ...args) {
  obj.fn = this;           
  const result = obj.fn(...args);
  delete obj.fn;
  return result;
};

// apply: same, but args come as an array
Function.prototype.myApply = function (obj, args = []) {
  return this.myCall(obj, ...args);
};

// bind: returns a function to run later
Function.prototype.myBind = function (obj, ...args) {
  return (...more) => this.myCall(obj, ...args, ...more);
};

// Test
function greet(a, ...b) {
  return ${a} ${this.name} ${b.join("")};
}
const user = { name: "Kanu" };

console.log(greet.myCall(user, "Hi", "!"));       // Hi Kanu!
console.log(greet.myApply(user, ["Hello", "."])); // Hello Kanu.
console.log(greet.myBind(user, "Hey")("?"));      // Hey Kanu?

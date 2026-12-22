// Inside these methods, "this" is the array they are called on

Array.prototype.myMap = function (cb) {
  const result = [];
  for (let i = 0; i < this.length; i++) {
    result.push(cb(this[i], i, this));
  }
  return result;
};

Array.prototype.myFilter = function (cb) {
  const result = [];
  for (let i = 0; i < this.length; i++) {
    if (cb(this[i], i, this)) result.push(this[i]);
  }
  return result;
};

Array.prototype.myReduce = function (cb, initial) {
  let total = initial;
  let start = 0;

  // no initial value: start with the first item
  if (total === undefined) {
    total = this[0];
    start = 1;
  }

  for (let i = start; i < this.length; i++) {
    total = cb(total, this[i], i, this);
  }
  return total;
};

// Test
const nums = [1, 2, 3, 4];
console.log(nums.myMap((n) => n * 2)); // [2, 4, 6, 8]
console.log(nums.myFilter((n) => n % 2 === 0)); // [2, 4]
console.log(nums.myReduce((a, b) => a + b, 0)); // 10

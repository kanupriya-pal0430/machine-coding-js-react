// Throttle: run fn at most once every "delay" ms
function throttle(fn, delay) {
  let last = 0; // time of the last run

  return function (...args) {
    if (Date.now() - last < delay) return; // too soon, ignore
    last = Date.now();
    fn.apply(this, args);
  };
}

// Test: fake scrolling, called every 50ms for 1 second
const onScroll = throttle(() => console.log("scroll handled"), 300);
const id = setInterval(onScroll, 50);
setTimeout(() => clearInterval(id), 1000);

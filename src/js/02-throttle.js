function throttle(fn, delay) {
  let last = 0;
  return function (...args) {
    if (Date.now() - last < delay) return; 
    last = Date.now();
    fn.apply(this, args);
  };
}
const onScroll = throttle(() => console.log("scroll handled"), 300);
const id = setInterval(onScroll, 50);
setTimeout(() => clearInterval(id), 1000);

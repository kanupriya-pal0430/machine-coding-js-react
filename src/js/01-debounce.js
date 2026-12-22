// Debounce: run fn only after the calls STOP for "delay" ms
function debounce(fn, delay) {
  let timer; // shared by every call (closure)

  function debounced(...args) {
    clearTimeout(timer); // cancel the previous call
    timer = setTimeout(() => fn.apply(this, args), delay); // start a new wait
  }

  return debounced;
}

// Test: fake typing, one new letter every 100ms
const search = debounce((text) => console.log("API call:", text), 300);

["r", "re", "rea", "reac", "react"].forEach((text, i) => {
  setTimeout(() => {
    console.log("typed:", text);
    search(text);
  }, i * 100);
});
// Letters come faster than 300ms, so only "react" reaches the API

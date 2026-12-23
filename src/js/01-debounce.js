function debounce(fn, delay) {
  let timer; 
  function debounced(...args) {
    clearTimeout(timer); 
    timer = setTimeout(() => fn.apply(this, args), delay);
  }
  return debounced;
}

const search = debounce((text) => console.log("API call:", text), 300);

setTimeout(() => search("r"), 0);
setTimeout(() => search("re"), 100);
setTimeout(() => search("rea"), 200);
setTimeout(() => search("reac"), 300);
setTimeout(() => search("react"), 400);

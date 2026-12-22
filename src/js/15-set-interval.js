// setInterval using setTimeout: each tick schedules the next one
function mySetInterval(fn, ms) {
  let id;

  function tick() {
    id = setTimeout(tick, ms); // schedule the next tick first
    fn();
  }

  id = setTimeout(tick, ms);
  return () => clearTimeout(id); // call this to stop
}

// Test
let count = 0;
const stop = mySetInterval(() => {
  count++;
  console.log("tick", count);
  if (count === 3) stop();
}, 300);

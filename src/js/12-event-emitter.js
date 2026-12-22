// Event emitter: save functions by event name, call them on emit
class EventEmitter {
  events = {}; // { login: [fn1, fn2] }

  on(name, fn) {
    if (!this.events[name]) this.events[name] = [];
    this.events[name].push(fn);
  }

  off(name, fn) {
    if (!this.events[name]) return;
    this.events[name] = this.events[name].filter((f) => f !== fn);
  }

  once(name, fn) {
    const wrapper = (...args) => {
      this.off(name, wrapper); // remove itself, so it runs only once
      fn(...args);
    };
    this.on(name, wrapper);
  }

  emit(name, ...args) {
    if (!this.events[name]) return;
    this.events[name].forEach((fn) => fn(...args));
  }
}

// Test
const bus = new EventEmitter();
bus.on("login", (user) => console.log("on", user));
bus.once("login", (user) => console.log("once", user));
bus.emit("login", "Aman"); // both run
bus.emit("login", "Diya"); // only "on" runs

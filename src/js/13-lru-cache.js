// LRU cache: when full, remove the Least Recently Used item.
// A Map keeps order: the first key is the oldest, the last key is the newest
class LRUCache {
  constructor(limit) {
    this.limit = limit;
    this.map = new Map();
  }

  get(key) {
    if (!this.map.has(key)) return -1;
    const value = this.map.get(key);
    this.map.delete(key); // delete and add again = now the newest
    this.map.set(key, value);
    return value;
  }

  put(key, value) {
    this.map.delete(key);
    this.map.set(key, value);
    if (this.map.size > this.limit) {
      const oldest = this.map.keys().next().value; // first key
      this.map.delete(oldest);
    }
  }
}

// Test
const cache = new LRUCache(2);
cache.put("a", 1);
cache.put("b", 2);
cache.get("a"); // a was just used
cache.put("c", 3); // full, so b (oldest) is removed
console.log(cache.get("b")); // -1
console.log(cache.get("a")); // 1

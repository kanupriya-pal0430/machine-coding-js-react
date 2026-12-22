// get: read a nested value from a path string, safely
function get(obj, path, fallback) {
  // "users[0].name" -> "users.0.name" -> ["users", "0", "name"]
  const keys = path.replaceAll("[", ".").replaceAll("]", "").split(".");

  let value = obj;
  for (const key of keys) {
    value = value?.[key]; // ?. stops at undefined instead of crashing
  }
  return value === undefined ? fallback : value;
}

// Test
const data = { users: [{ name: "Meera" }] };
console.log(get(data, "users[0].name")); // Meera
console.log(get(data, "users[5].name", "not found")); // not found

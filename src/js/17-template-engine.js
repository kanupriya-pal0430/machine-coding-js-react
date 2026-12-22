// Template engine: replace every {{key}} with data[key]
function render(template, data) {
  // /{{(\w+)}}/g finds {{name}}, and "key" is the word inside
  return template.replace(/{{(\w+)}}/g, (match, key) => data[key] ?? "");
}

// Test
console.log(render("Hi {{name}}, you are {{age}}", { name: "Zoya", age: 22 }));

// Retry: if fn fails, wait and try again. Double the wait each time
async function retry(fn, retries = 3, delay = 200) {
  for (let attempt = 0; attempt <= retries; attempt++) {
    try {
      return await fn(); // passed: return the result
    } catch (error) {
      if (attempt === retries) throw error; // no tries left
      await new Promise((r) => setTimeout(r, delay)); // wait
      delay = delay * 2; // 200 -> 400 -> 800
    }
  }
}

// Test: fails twice, passes on the third try
let count = 0;
async function fakeApi() {
  count++;
  console.log("try", count);
  if (count < 3) throw new Error("fail");
  return "success";
}

retry(fakeApi).then(console.log);

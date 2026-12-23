async function retry(fn, retries = 3, delay = 200) {
  for (let attempt = 0; attempt <= retries; attempt++) {
    try {
      return await fn(); 
    } catch (error) {
      if (attempt === retries) throw error; 
      await new Promise((r) => setTimeout(r, delay));
      delay = delay * 2;
    }
  }
}

let count = 0;
async function fakeApi() {
  count++;
  console.log("try", count);
  if (count < 3) throw new Error("fail");
  return "success";
}

retry(fakeApi).then(console.log);

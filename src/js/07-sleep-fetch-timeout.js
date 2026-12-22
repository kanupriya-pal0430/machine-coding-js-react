// sleep: a promise that resolves after "ms"
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

// fetch with timeout: the browser cancels the request after "ms"
const fetchWithTimeout = (url, ms) => fetch(url, { signal: AbortSignal.timeout(ms) });

// Test
console.log("start");
sleep(500).then(() => console.log("after 500ms"));

// This API takes 600ms, but we wait only 100ms
fetchWithTimeout("/api/posts?page=1", 100).catch((e) => console.log(e.name)); // TimeoutError

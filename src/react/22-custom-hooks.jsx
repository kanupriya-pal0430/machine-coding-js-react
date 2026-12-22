import { useEffect, useRef, useState } from "react";

// The value updates only after typing stops
function useDebounce(value, delay) {
  const [debounced, setDebounced] = useState(value);
  useEffect(() => {
    const id = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(id);
  }, [value, delay]);
  return debounced;
}

// Previous value. Effects run after render, so the ref still holds the old value
function usePrevious(value) {
  const ref = useRef();
  useEffect(() => {
    ref.current = value;
  }, [value]);
  return ref.current;
}

// The value survives a page refresh
function useLocalStorage(key, initial) {
  const [value, setValue] = useState(() => JSON.parse(localStorage.getItem(key)) ?? initial);
  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(value));
  }, [key, value]);
  return [value, setValue];
}

// Data + loading + error
function useFetch(url) {
  const [state, setState] = useState({ loading: true });
  useEffect(() => {
    const ctrl = new AbortController();
    setState({ loading: true });
    fetch(url, { signal: ctrl.signal })
      .then((res) => res.json())
      .then((data) => setState({ data }))
      .catch((error) => error.name !== "AbortError" && setState({ error }));
    return () => ctrl.abort();
  }, [url]);
  return state;
}

// Click outside an element
function useOutsideClick(ref, callback) {
  useEffect(() => {
    const onClick = (e) => !ref.current?.contains(e.target) && callback();
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  });
}

// setInterval that always runs the latest callback
function useInterval(callback, delay) {
  const saved = useRef();
  useEffect(() => {
    saved.current = callback;
  });
  useEffect(() => {
    const id = setInterval(() => saved.current(), delay);
    return () => clearInterval(id);
  }, [delay]);
}

export default function Demo() {
  const [text, setText] = useState("");
  const [count, setCount] = useLocalStorage("count", 0);
  const [open, setOpen] = useState(false);
  const [seconds, setSeconds] = useState(0);
  const menu = useRef();

  const debounced = useDebounce(text, 500);
  const { data, loading } = useFetch("/api/search?q=react");
  useOutsideClick(menu, () => setOpen(false));
  useInterval(() => setSeconds(seconds + 1), 1000);

  return (
    <>
      <input placeholder="Type fast" value={text} onChange={(e) => setText(e.target.value)} />
      <p>useDebounce: {debounced}</p>
      <button onClick={() => setCount(count + 1)}>Count {count}</button> refresh the page, the count stays
      <p>useFetch: {loading ? "Loading..." : data?.join(", ")}</p>
      <div ref={menu}>
        <button onClick={() => setOpen(!open)}>Menu</button> {open && "Open. Click outside."}
      </div>
      <p>useInterval: {seconds}</p>
      <PreviousDemo />
    </>
  );
}

function PreviousDemo() {
  const [n, setN] = useState(0);
  const previous = usePrevious(n);
  return (
    <p>
      <button onClick={() => setN(n + 1)}>+1</button> now {n}, previous {previous}
    </p>
  );
}

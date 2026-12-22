import { useEffect, useState } from "react";

export default function Autocomplete() {
  const [text, setText] = useState("");
  const [items, setItems] = useState([]);
  const [status, setStatus] = useState("idle"); // idle | loading | done | error
  const [active, setActive] = useState(-1); // item picked with the arrow keys

  useEffect(() => {
    if (status !== "loading") return;
    const ctrl = new AbortController();

    // Debounce: call the API 300ms after typing stops
    const timer = setTimeout(async () => {
      try {
        const res = await fetch(`/api/search?q=${encodeURIComponent(text)}`, { signal: ctrl.signal });
        if (!res.ok) throw new Error("Request failed");
        setItems(await res.json());
        setStatus("done");
      } catch (e) {
        if (e.name !== "AbortError") setStatus("error");
      }
    }, 300);

    // Cleanup: cancel the old timer and the old request
    return () => {
      clearTimeout(timer);
      ctrl.abort();
    };
  }, [text, status]);

  const onChange = (value) => {
    setText(value);
    setActive(-1);
    setStatus(value.trim() ? "loading" : "idle");
  };

  const select = (item) => {
    setText(item);
    setStatus("idle"); // close the list
  };

  const onKeyDown = (e) => {
    if (status !== "done") return;
    if (e.key === "ArrowDown") setActive((i) => Math.min(i + 1, items.length - 1));
    if (e.key === "ArrowUp") setActive((i) => Math.max(i - 1, 0));
    if (e.key === "Enter" && items[active]) select(items[active]);
    if (e.key === "Escape") setStatus("idle");
  };

  return (
    <>
      <input
        placeholder="Type: re"
        value={text}
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={onKeyDown}
      />
      {status === "loading" && <p>Loading...</p>}
      {status === "error" && <p className="error">Something went wrong</p>}
      {status === "done" && items.length === 0 && <p>No results</p>}
      {status === "done" &&
        items.map((item, i) => (
          <div key={item} className={`option ${i === active ? "active" : ""}`} onClick={() => select(item)}>
            {item}
          </div>
        ))}
    </>
  );
}

import { useRef, useState } from "react";

export default function Chat() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [streaming, setStreaming] = useState(false);
  const ctrl = useRef(null);

  // Add the new chunk to the last message
  const appendToLast = (chunk) =>
    setMessages((old) =>
      old.map((m, i) => (i === old.length - 1 ? { ...m, text: m.text + chunk } : m))
    );

  const send = async (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    setMessages([...messages, { role: "user", text: input }, { role: "bot", text: "" }]);
    setInput("");
    setStreaming(true);
    ctrl.current = new AbortController();

    try {
      const res = await fetch("/api/chat", { method: "POST", body: input, signal: ctrl.current.signal });
      const reader = res.body.getReader();
      const decoder = new TextDecoder();

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        appendToLast(decoder.decode(value, { stream: true }));
      }
    } catch (e) {
      if (e.name !== "AbortError") appendToLast("Something went wrong");
    } finally {
      setStreaming(false);
    }
  };

  return (
    <>
      {messages.map((m, i) => (
        <p key={i} className={`bubble ${m.role}`}>{m.text || "..."}</p>
      ))}
      <form onSubmit={send}>
        <input placeholder="Ask something" value={input} onChange={(e) => setInput(e.target.value)} />{" "}
        {streaming ? (
          <button key="stop" type="button" onClick={() => ctrl.current.abort()}>Stop</button>
        ) : (
          <button key="send">Send</button>
        )}
      </form>
    </>
  );
}

import { useEffect, useReducer, useState } from "react";

// All the logic in one place. It is a pure function, so it is easy to test
function reducer(todos, action) {
  switch (action.type) {
    case "add":
      return [...todos, { id: action.id, text: action.text, done: false }];
    case "toggle":
      return todos.map((t) => (t.id === action.id ? { ...t, done: !t.done } : t));
    case "delete":
      return todos.filter((t) => t.id !== action.id);
  }
}

const FILTERS = {
  all: () => true,
  active: (t) => !t.done,
  done: (t) => t.done,
};

const load = () => JSON.parse(localStorage.getItem("todos")) || [];

export default function TodoApp() {
  const [todos, dispatch] = useReducer(reducer, null, load);
  const [text, setText] = useState("");
  const [filter, setFilter] = useState("all");

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  const onAdd = (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    dispatch({ type: "add", id: crypto.randomUUID(), text: text.trim() });
    setText("");
  };

  return (
    <>
      <form onSubmit={onAdd}>
        <input placeholder="New todo" value={text} onChange={(e) => setText(e.target.value)} />{" "}
        <button>Add</button>
      </form>
      {Object.keys(FILTERS).map((f) => (
        <button key={f} className={f === filter ? "active" : ""} onClick={() => setFilter(f)}>{f}</button>
      ))}
      {todos.filter(FILTERS[filter]).map((t) => (
        <div key={t.id} className="row">
          <label className={t.done ? "done" : ""}>
            <input type="checkbox" checked={t.done} onChange={() => dispatch({ type: "toggle", id: t.id })} /> {t.text}
          </label>
          <button onClick={() => dispatch({ type: "delete", id: t.id })}>Delete</button>
        </div>
      ))}
      <p>{todos.filter(FILTERS.active).length} items left</p>
    </>
  );
}

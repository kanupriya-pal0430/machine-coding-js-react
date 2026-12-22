import { useState } from "react";

const COLUMNS = ["todo", "doing", "done"];

export default function Kanban() {
  const [tasks, setTasks] = useState([
    { id: 1, text: "Task A", column: "todo" },
    { id: 2, text: "Task B", column: "todo" },
  ]);

  // Drop: change the column of that task
  const onDrop = (e, column) => {
    e.preventDefault();
    const id = Number(e.dataTransfer.getData("id"));
    setTasks(tasks.map((t) => (t.id === id ? { ...t, column } : t)));
  };

  return (
    <div className="columns">
      {COLUMNS.map((column) => (
        <div
          key={column}
          className="column"
          onDragOver={(e) => e.preventDefault()} // without this, drop does not work
          onDrop={(e) => onDrop(e, column)}
        >
          <b>{column}</b>
          {tasks
            .filter((t) => t.column === column)
            .map((t) => (
              <div
                key={t.id}
                className="item"
                draggable
                onDragStart={(e) => e.dataTransfer.setData("id", t.id)}
              >
                {t.text}
              </div>
            ))}
        </div>
      ))}
    </div>
  );
}

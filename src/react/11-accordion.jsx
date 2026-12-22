import { useState } from "react";

const items = [
  { id: 1, title: "What is React?", body: "A library for building UI." },
  { id: 2, title: "What is a hook?", body: "A function to use React features." },
  { id: 3, title: "What is a key?", body: "A stable id for a list item." },
];

// multiple = true lets many items stay open together
function Accordion({ items, multiple = false }) {
  const [openIds, setOpenIds] = useState([]);

  const toggle = (id) => {
    if (openIds.includes(id)) setOpenIds(openIds.filter((x) => x !== id));
    else setOpenIds(multiple ? [...openIds, id] : [id]);
  };

  return items.map(({ id, title, body }) => {
    const isOpen = openIds.includes(id);
    return (
      <div key={id} className="row">
        <button className="wide" aria-expanded={isOpen} onClick={() => toggle(id)}>
          {title} <span>{isOpen ? "−" : "+"}</span>
        </button>
        {isOpen && <p>{body}</p>}
      </div>
    );
  });
}

export default function Demo() {
  return <Accordion items={items} />;
}

import { useState } from "react";

const tabs = [
  { label: "Home", content: "This is home" },
  { label: "Profile", content: "This is profile" },
  { label: "Settings", content: "These are settings" },
];

function Tabs({ tabs }) {
  const [active, setActive] = useState(0); // index of the active tab

  // Change tab with arrow keys. % wraps from the last tab to the first
  const onKeyDown = (e) => {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
    if (!step) return;
    const next = (active + step + tabs.length) % tabs.length;
    setActive(next);
    e.currentTarget.children[next].focus();
  };

  return (
    <>
      <div role="tablist" onKeyDown={onKeyDown}>
        {tabs.map((tab, i) => (
          <button
            key={tab.label}
            role="tab"
            aria-selected={i === active}
            tabIndex={i === active ? 0 : -1}
            className={i === active ? "active" : ""}
            onClick={() => setActive(i)}
          >
            {tab.label}
          </button>
        ))}
      </div>
      <p role="tabpanel">{tabs[active].content}</p>
    </>
  );
}

export default function Demo() {
  return <Tabs tabs={tabs} />;
}

import { useState } from "react";

const items = Array.from({ length: 100000 }, (_, i) => `Row ${i + 1}`);

function VirtualList({ items, height = 280, rowHeight = 40, extra = 3 }) {
  const [scrollTop, setScrollTop] = useState(0);

  // Only the visible rows, plus a few extra above and below to avoid blank space
  const start = Math.max(0, Math.floor(scrollTop / rowHeight) - extra);
  const end = Math.ceil((scrollTop + height) / rowHeight) + extra;
  const visible = items.slice(start, end);

  return (
    <>
      <div style={{ height, overflowY: "auto" }} onScroll={(e) => setScrollTop(e.currentTarget.scrollTop)}>
        {/* As tall as the full list, so the scrollbar looks right */}
        <div style={{ height: items.length * rowHeight, position: "relative" }}>
          {visible.map((item, i) => (
            <div key={start + i} style={{ position: "absolute", top: (start + i) * rowHeight }}>
              {item}
            </div>
          ))}
        </div>
      </div>
      <p>Total: {items.length}, in DOM: {visible.length}</p>
    </>
  );
}

export default function Demo() {
  return <VirtualList items={items} />;
}

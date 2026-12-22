import { useState } from "react";

// First page, last page, and the pages around the current one
function getPages(current, total) {
  if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1);
  if (current <= 4) return [1, 2, 3, 4, 5, "...", total];
  if (current >= total - 3) return [1, "...", total - 4, total - 3, total - 2, total - 1, total];
  return [1, "...", current - 1, current, current + 1, "...", total];
}

function Pagination({ page, total, onChange }) {
  return (
    <>
      <button disabled={page === 1} onClick={() => onChange(page - 1)}>Prev</button>
      {getPages(page, total).map((p, i) =>
        p === "..." ? (
          <span key={i}>... </span>
        ) : (
          <button key={i} className={p === page ? "active" : ""} aria-current={p === page ? "page" : undefined} onClick={() => onChange(p)}>{p}</button>
        )
      )}
      <button disabled={page === total} onClick={() => onChange(page + 1)}>Next</button>
    </>
  );
}

export default function Demo() {
  const [page, setPage] = useState(1);
  return <Pagination page={page} total={20} onChange={setPage} />;
}

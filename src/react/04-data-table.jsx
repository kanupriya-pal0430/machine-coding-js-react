import { useMemo, useState } from "react";

const PAGE_SIZE = 5;
const users = Array.from({ length: 23 }, (_, i) => ({
  id: i + 1,
  name: ["Aman", "Diya", "Kabir", "Meera"][i % 4] + " " + (i + 1),
  age: 20 + ((i * 7) % 30),
}));

export default function DataTable() {
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState({ key: "name", asc: true });
  const [page, setPage] = useState(1);

  // Search + sort. Does not run again when only the page changes
  const filtered = useMemo(() => {
    const query = search.toLowerCase();
    return users
      .filter((u) => u.name.toLowerCase().includes(query))
      .sort((a, b) => {
        const order = a[sort.key] > b[sort.key] ? 1 : -1;
        return sort.asc ? order : -order;
      });
  }, [search, sort]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const rows = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const onSearch = (e) => {
    setSearch(e.target.value);
    setPage(1);
  };

  // Click on the same column: reverse the order
  const onSort = (key) => {
    setSort({ key, asc: sort.key === key ? !sort.asc : true });
    setPage(1);
  };

  return (
    <>
      <input placeholder="Search name" value={search} onChange={onSearch} />
      <table>
        <thead>
          <tr>
            {["name", "age"].map((key) => (
              <th key={key} onClick={() => onSort(key)}>
                {key} {sort.key === key && (sort.asc ? "▲" : "▼")}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((u) => (
            <tr key={u.id}>
              <td>{u.name}</td>
              <td>{u.age}</td>
            </tr>
          ))}
        </tbody>
      </table>
      {rows.length === 0 && <p>No results</p>}
      <button disabled={page === 1} onClick={() => setPage(page - 1)}>Prev</button>
      {page} / {totalPages}{" "}
      <button disabled={page === totalPages} onClick={() => setPage(page + 1)}>Next</button>
    </>
  );
}

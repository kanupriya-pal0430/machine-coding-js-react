import { useState } from "react";

const data = {
  id: 1,
  name: "project",
  children: [
    { id: 2, name: "src", children: [{ id: 3, name: "App.jsx" }] },
    { id: 4, name: "package.json" },
  ],
};

// Go down until we find the right folder, then add the new item
function addNode(node, parentId, newNode) {
  if (!node.children) return node; // it is a file
  if (node.id === parentId) return { ...node, children: [...node.children, newNode] };
  return { ...node, children: node.children.map((c) => addNode(c, parentId, newNode)) };
}

function Item({ node, onAdd }) {
  const [open, setOpen] = useState(true);

  if (!node.children) return <div>📄 {node.name}</div>;

  return (
    <div>
      <span className="link" onClick={() => setOpen(!open)}>
        {open ? "📂" : "📁"} {node.name}
      </span>{" "}
      <button onClick={() => onAdd(node.id, false)}>+ File</button>
      <button onClick={() => onAdd(node.id, true)}>+ Folder</button>

      {/* Recursion: the component renders itself */}
      {open && (
        <div style={{ paddingLeft: 24 }}>
          {node.children.map((child) => (
            <Item key={child.id} node={child} onAdd={onAdd} />
          ))}
        </div>
      )}
    </div>
  );
}

export default function FileExplorer() {
  const [tree, setTree] = useState(data);

  const onAdd = (parentId, isFolder) => {
    const name = prompt("Name?");
    if (!name) return;
    const newNode = { id: Date.now(), name, children: isFolder ? [] : undefined };
    setTree(addNode(tree, parentId, newNode));
  };

  return <Item node={tree} onAdd={onAdd} />;
}

import { useState } from "react";

// Reusable hook: adds undo/redo to any value
function useHistory(initial) {
  const [{ past, present, future }, setState] = useState({ past: [], present: initial, future: [] });

  return {
    past,
    present,
    future,
    set: (value) => setState({ past: [...past, present], present: value, future: [] }),
    undo: () => setState({ past: past.slice(0, -1), present: past.at(-1), future: [present, ...future] }),
    redo: () => setState({ past: [...past, present], present: future[0], future: future.slice(1) }),
  };
}

export default function Counter() {
  const { past, present, future, set, undo, redo } = useHistory(0);

  return (
    <>
      <p className="big">{present}</p>
      <button onClick={() => set(present + 1)}>+1</button>
      <button disabled={!past.length} onClick={undo}>Undo</button>
      <button disabled={!future.length} onClick={redo}>Redo</button>
      <p>past: [{past.join(", ")}]</p>
      <p>future: [{future.join(", ")}]</p>
    </>
  );
}

import { useEffect, useState } from "react";

const LIMIT = 3; // how many can run at once

export default function ProgressBars() {
  const [bars, setBars] = useState([]); // for example [100, 40, 40, 0]

  useEffect(() => {
    // The first LIMIT bars that are not finished
    const running = bars
      .map((_, i) => i)
      .filter((i) => bars[i] < 100)
      .slice(0, LIMIT);
    if (!running.length) return;

    const id = setTimeout(() => {
      setBars(bars.map((value, i) => (running.includes(i) ? value + 5 : value)));
    }, 100);
    return () => clearTimeout(id);
  }, [bars]);

  return (
    <>
      <button onClick={() => setBars([...bars, 0])}>Add bar</button>
      {bars.map((value, i) => (
        <progress key={i} value={value} max={100} />
      ))}
    </>
  );
}

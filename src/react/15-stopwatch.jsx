import { useEffect, useState } from "react";

// 65400 -> "01:05.4"
function format(ms) {
  const minutes = String(Math.floor(ms / 60000)).padStart(2, "0");
  const seconds = String(Math.floor(ms / 1000) % 60).padStart(2, "0");
  return `${minutes}:${seconds}.${Math.floor(ms / 100) % 10}`;
}

export default function Stopwatch() {
  const [time, setTime] = useState(0); // milliseconds
  const [running, setRunning] = useState(false);

  useEffect(() => {
    if (!running) return;
    // Don't count ticks. Subtract the start time, so the time is always correct
    const start = Date.now() - time;
    const id = setInterval(() => setTime(Date.now() - start), 50);
    return () => clearInterval(id);
  }, [running]);

  const reset = () => {
    setRunning(false);
    setTime(0);
  };

  return (
    <>
      <p className="big">{format(time)}</p>
      <button onClick={() => setRunning(!running)}>{running ? "Pause" : "Start"}</button>
      <button onClick={reset}>Reset</button>
    </>
  );
}

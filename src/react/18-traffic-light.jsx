import { useEffect, useState } from "react";

// Each light knows how long it stays on and which light is next
const LIGHTS = {
  red: { time: 4000, next: "green" },
  yellow: { time: 1000, next: "red" },
  green: { time: 3000, next: "yellow" },
};

export default function TrafficLight() {
  const [light, setLight] = useState("red");

  useEffect(() => {
    const id = setTimeout(() => setLight(LIGHTS[light].next), LIGHTS[light].time);
    return () => clearTimeout(id);
  }, [light]);

  return (
    <div className="signal">
      {Object.keys(LIGHTS).map((color) => (
        <div
          key={color}
          className="light"
          style={{ background: color === light ? color : "#4a5568" }}
        />
      ))}
      <p>{light}</p>
    </div>
  );
}

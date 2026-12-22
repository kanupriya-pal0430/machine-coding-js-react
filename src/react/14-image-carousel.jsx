import { useEffect, useState } from "react";

const slides = ["#e4572e", "#17917c", "#3566d6"]; // image URLs in a real app

export default function Carousel({ delay = 2000 }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  // % wraps around in both directions
  const move = (step) => setIndex((i) => (i + step + slides.length) % slides.length);

  useEffect(() => {
    if (paused) return;
    const id = setInterval(() => move(1), delay);
    return () => clearInterval(id);
  }, [paused, delay]);

  return (
    <div onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      <div className="viewport">
        {/* All slides sit in one row, and we move the row */}
        <div className="track" style={{ transform: `translateX(-${index * 100}%)` }}>
          {slides.map((color, i) => (
            <div key={color} className="slide" style={{ background: color }}>Slide {i + 1}</div>
          ))}
        </div>
      </div>
      <button onClick={() => move(-1)}>Prev</button>
      {slides.map((color, i) => (
        <button
          key={color}
          className={`dot ${i === index ? "active" : ""}`}
          aria-label={`Go to slide ${i + 1}`}
          onClick={() => setIndex(i)}
        />
      ))}
      <button onClick={() => move(1)}>Next</button>
    </div>
  );
}

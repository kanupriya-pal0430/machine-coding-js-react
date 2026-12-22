import { useState } from "react";

// The parent owns the value, so this component can be reused anywhere
function StarRating({ value, onChange, max = 5 }) {
  const [hover, setHover] = useState(0); // preview only

  return (
    <div onMouseLeave={() => setHover(0)}>
      {Array.from({ length: max }, (_, i) => i + 1).map((star) => (
        <button
          key={star}
          className="star"
          aria-label={`${star} stars`}
          style={{ color: star <= (hover || value) ? "#f5a623" : "#c3cad6" }}
          onMouseEnter={() => setHover(star)}
          onClick={() => onChange(star)}
        >
          ★
        </button>
      ))}
    </div>
  );
}

export default function Demo() {
  const [rating, setRating] = useState(3);
  return (
    <>
      <StarRating value={rating} onChange={setRating} />
      <p>Rating: {rating}</p>
    </>
  );
}

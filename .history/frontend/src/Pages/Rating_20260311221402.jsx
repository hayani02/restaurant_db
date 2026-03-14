import { useState } from "react";

function Rating() {
  const [rating, setRating] = useState(
    Number(localStorage.getItem("rating")) || 0,
  );

  const handleRating = (value) => {
    setRating(value);
    localStorage.setItem("rating", value);
  };

  return (
    <div style={{ textAlign: "center", marginTop: "40px" }}>
      <h3>Rate our restaurant</h3>

      {[1, 2, 3, 4, 5].map((star) => (
        <span
          key={star}
          onClick={() => handleRating(star)}
          style={{
            fontSize: "30px",
            cursor: "pointer",
            color: star <= rating ? "#c6a75e" : "#ccc",
          }}
        >
          ⭐
        </span>
      ))}

      {rating > 0 && <p>Your rating: {rating}/5</p>}
    </div>
  );
}

export default Rating;

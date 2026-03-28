import React from "react";

export default function RatingStars({ value = 0 }) {
  const full = Math.floor(value);
  const half = value - full >= 0.5;
  const stars = [];
  for (let i = 0; i < 5; i++) {
    const isFull = i < full;
    const isHalf = i === full && half;
    stars.push(
      <span key={i} className={"star " + (isFull ? "starFull" : isHalf ? "starHalf" : "starEmpty")} aria-hidden="true">
        ★
      </span>
    );
  }
  return <span className="stars">{stars}</span>;
}

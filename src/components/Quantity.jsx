import React from "react";

export default function Quantity({ value, onChange }) {
  return (
    <div className="qty">
      <button className="qtyBtn" onClick={() => onChange(Math.max(1, value - 1))} aria-label="Decrease quantity">−</button>
      <input
        className="qtyInput"
        value={value}
        inputMode="numeric"
        onChange={(e) => {
          const n = Number(e.target.value.replace(/[^0-9]/g, ""));
          if (!Number.isFinite(n) || n <= 0) return;
          onChange(Math.min(99, n));
        }}
        aria-label="Quantity"
      />
      <button className="qtyBtn" onClick={() => onChange(Math.min(99, value + 1))} aria-label="Increase quantity">+</button>
    </div>
  );
}

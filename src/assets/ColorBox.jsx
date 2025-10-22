import React, { useState } from "react";
import "../index.css";

export default function ColorBox() {
  const [isRed, setIsRed] = useState(true);

  return (
    <div style={{ textAlign: "center", marginTop: 40 }}>
      <h2>ColorBox - Conditional Class Example </h2>
      <div className={`box ${isRed ? "red" : "blue"}`}> </div>
      <button
        onClick={() => setIsRed(!isRed)}
        style={{
          marginTop: 10,
          padding: "8px 14px",
          borderRadius: 5,
          border: "none",
          backgroundColor: "#4CAF50",
          color: "white",
          cursor: "pointer",
        }}
      >
        Toggle Color
      </button>
    </div>
  );
}

import React, { useState } from "react";

export default function ColorToogle() {
  const [isRed, setIsRed] = useState(false);
  return (
    <div style={{ padding: 20 }}>
      <h2 style={{ color: isRed ? "red" : "blue" }}>
        {isRed ? "red text" : "blue text"}
      </h2>
      <button onClick={() => setIsRed(!isRed)}> Toogle Color</button>
    </div>
  );
}

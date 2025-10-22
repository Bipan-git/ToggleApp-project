// App.jsx
import React from "react";
import ThemeToggle from "./assets/ThemeToggle";
import ColorBox from "./assets/ColorBox";

export default function App() {
  return (
    <div>
      <h1 style={{ textAlign: "center" }}>
        React — Day 7: Conditional Styling
      </h1>
      <ThemeToggle />
      <ColorBox />
    </div>
  );
}

import React, { useState } from "react";

export default function ThemeToggle() {
  const [darkMode, setDarkMode] = useState(false);

  const toggleTheme = () => setDarkMode(!darkMode);

  const themeStyles = {
    backgroundColor: darkMode ? "#121212" : "#ffffff",
    color: darkMode ? "#f5f5f5" : "#222",
    minHeight: "200px",
    borderRadius: "10px",
    margin: "20px auto",
    width: "300px",
    textAlign: "center",
    padding: "20px",
    boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
    transition: "all 0.4s ease",
  };
  return (
    <div style={themeStyles}>
      <h2>{darkMode ? "🌙 Dark Mode" : "☀️ Light Mode"}</h2>
      <p>This box changes color based on your theme.</p>
      <button
        onClick={toggleTheme}
        style={{
          padding: "10px 20px",
          backgroundColor: darkMode ? "#333" : "#ddd",
          color: darkMode ? "white" : "black",
          border: "none",
          borderRadius: "8px",
          cursor: "pointer",
        }}
      >
        Toggle Theme
      </button>
    </div>
  );
}

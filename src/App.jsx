import { useState, useEffect } from "react";
import Dashboard from "./pages/Dashboard";
import "./App.css";

function App() {
  const [theme, setTheme] = useState("dark");

  // Load saved theme
  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme) setTheme(savedTheme);
  }, []);

  // Apply theme
  useEffect(() => {
    document.body.className = theme;
    localStorage.setItem("theme", theme);
  }, [theme]);

  return (
    <>
      {/* 🔥 THEME TOGGLE */}
      <div style={{ position: "fixed", top: 20, right: 20, zIndex: 1000 }}>
        <button
          onClick={() =>
            setTheme(theme === "dark" ? "light" : "dark")
          }
          style={{
            padding: "8px 12px",
            borderRadius: "8px",
            border: "none",
            cursor: "pointer",
            background: "#3b82f6",
            color: "white"
          }}
        >
          {theme === "dark" ? "☀ Light" : "🌙 Dark"}
        </button>
      </div>

      {/* 🔥 YOUR DASHBOARD */}
      <Dashboard />
    </>
  );
}

export default App;
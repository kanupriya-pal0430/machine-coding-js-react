import { useEffect, useState } from "react";

// CSS:  :root { --bg: white }   [data-theme="dark"] { --bg: black }

// The user's choice first, otherwise the system setting
export default function DarkMode() {
  const [theme, setTheme] = useState(
    () => localStorage.getItem("theme") ?? (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light")
  );

  useEffect(() => {
    document.documentElement.dataset.theme = theme; // <html data-theme="dark">
    localStorage.setItem("theme", theme);
  }, [theme]);

  return (
    <button onClick={() => setTheme(theme === "dark" ? "light" : "dark")}>
      {theme === "dark" ? "Light mode" : "Dark mode"}
    </button>
  );
}

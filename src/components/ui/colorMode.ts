import { useState, useEffect } from "react";

const STORAGE_KEY = "app-color-mode";

function getInitialMode(): "light" | "dark" {
  if (typeof window === "undefined") return "light";
  const stored = localStorage.getItem(STORAGE_KEY);
  if (stored === "light" || stored === "dark") return stored;
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

// Chakra v3 uses a `.dark` class on a parent element to activate dark tokens.
export function useColorMode() {
  const [colorMode, setColorMode] = useState<"light" | "dark">(getInitialMode);

  useEffect(() => {
    const root = document.documentElement;
    if (colorMode === "dark") {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
    localStorage.setItem(STORAGE_KEY, colorMode);
  }, [colorMode]);

  const toggleColorMode = () =>
    setColorMode((m) => (m === "light" ? "dark" : "light"));

  return { colorMode, toggleColorMode };
}

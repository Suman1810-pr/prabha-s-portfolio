"use client";

import React, { createContext, useContext, useState } from "react";

const ThemeContext = createContext({
  theme: "mixed",
  toggleTheme: () => {},
  isDark: true,
  mounted: true,
});

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState("mixed");

  const toggleTheme = () => {
    setTheme((prev) => (prev === "mixed" ? "dark" : "mixed"));
  };

  return (
    <ThemeContext.Provider
      value={{
        theme,
        toggleTheme,
        isDark: true,
        mounted: true,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
}

export const useTheme = () => useContext(ThemeContext);

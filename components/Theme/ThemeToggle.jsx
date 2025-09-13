// A React component for theme switching
import React, { useEffect, useState } from "react";
import { IoMdSunny } from "react-icons/io";
import { LuMoon } from "react-icons/lu";

const ThemeToggle = () => {
  const [isDarkTheme, setIsDarkTheme] = useState(false);

  const toggleTheme = () => {
    setIsDarkTheme(!isDarkTheme);
  };

  useEffect(() => {
    const body = document.body;
    if (isDarkTheme) {
      body.classList.add("dark-theme");
    } else {
      body.classList.remove("dark-theme");
    }
  }, [isDarkTheme]);

  return (
    <button onClick={toggleTheme}>
      {isDarkTheme ? <IoMdSunny /> : <LuMoon />}
      {isDarkTheme ? "LIght" : "Dark"}
    </button>
  );
};

export default ThemeToggle;

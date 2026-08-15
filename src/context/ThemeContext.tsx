"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { themes, accentColors, fonts } from "../data/preference";

export type ThemeType = "dark" | "light" | "midnight" | "soft-gray";
export type AccentColorType = "blue" | "cyan" | "purple" | "green" | "orange";
export type FontType = "jetbrains-mono" | "inter" | "public-sans" | "serif";

interface ThemeContextType {
  theme: ThemeType;
  accentColor: AccentColorType;
  font: FontType;
  setTheme: (theme: ThemeType) => void;
  setAccentColor: (color: AccentColorType) => void;
  setFont: (font: FontType) => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error("useTheme must be used within a ThemeProvider");
  }
  return context;
};



export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [theme, setTheme] = useState<ThemeType>("dark");
  const [accentColor, setAccentColor] = useState<AccentColorType>("blue");
  const [font, setFont] = useState<FontType>("inter");

  useEffect(() => {
    const storedTheme = sessionStorage.getItem("harshPortfolioTheme");
    if (storedTheme) setTheme(storedTheme as ThemeType);
    const storedAccent = sessionStorage.getItem("harshPortfolioAccentColor");
    if (storedAccent) setAccentColor(storedAccent as AccentColorType);
    const storedFont = sessionStorage.getItem("harshPortfolioFont");
    if (storedFont) setFont(storedFont as FontType);
  }, []);

  useEffect(() => {
    sessionStorage.setItem("harshPortfolioTheme", theme);
  }, [theme]);

  useEffect(() => {
    sessionStorage.setItem("harshPortfolioAccentColor", accentColor);
  }, [accentColor]);

  useEffect(() => {
    sessionStorage.setItem("harshPortfolioFont", font);
  }, [font]);

  useEffect(() => {
    const root = document.documentElement;
    const themeVariables = themes[theme];
    const accentVariables = accentColors[accentColor];
    const fontVariables = fonts[font];

    Object.entries({
      ...themeVariables,
      ...accentVariables,
      ...fontVariables,
    }).forEach(([key, value]) => {
      root.style.setProperty(key, value);
    });
  }, [theme, accentColor, font]);

  return (
    <ThemeContext.Provider
      value={{ theme, accentColor, font, setTheme, setAccentColor, setFont }}
    >
      {children}
    </ThemeContext.Provider>
  );
};

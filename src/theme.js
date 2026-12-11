import { createContext, createElement, useContext, useEffect, useMemo, useState } from "react";
import { createTheme, ThemeProvider } from "@mui/material/styles";

export const colors = {
  background: "#08111f",
  surface: "#101a2b",
  surfaceElevated: "#172238",
  surfaceSoft: "#0d1727",
  accent: "#38bdf8",
  accentHover: "#0ea5e9",
  accentDarkText: "#07111f",
  white: "#f8fafc",
  mutedText: "#a7b4c8",
  timelineLine: "#263650",
  border: "rgba(148, 163, 184, 0.14)",
};

export const shadows = {
  light: "0 12px 36px rgba(0, 0, 0, 0.18)",
  strong: "0 18px 48px rgba(2, 8, 23, 0.42)",
  image: "0 24px 70px rgba(56, 189, 248, 0.16)",
};

const ThemeModeContext = createContext(null);

const lightPalette = {
  background: "#f5f8fc",
  surface: "#ffffff",
  surfaceElevated: "#edf3f9",
  surfaceSoft: "#eaf2fa",
  accent: "#0284c7",
  accentHover: "#0369a1",
  accentDarkText: "#ffffff",
  white: "#0f172a",
  mutedText: "#526178",
  timelineLine: "#cbd5e1",
  border: "rgba(51, 65, 85, 0.14)",
};

const darkPalette = {
  background: "#08111f",
  surface: "#101a2b",
  surfaceElevated: "#172238",
  surfaceSoft: "#0d1727",
  accent: "#38bdf8",
  accentHover: "#0ea5e9",
  accentDarkText: "#07111f",
  white: "#f8fafc",
  mutedText: "#a7b4c8",
  timelineLine: "#263650",
  border: "rgba(148, 163, 184, 0.14)",
};

export const ThemeModeProvider = ({ children }) => {
  const [mode, setMode] = useState(() => localStorage.getItem("portfolio-theme") || "dark");

  useEffect(() => {
    const palette = mode === "light" ? lightPalette : darkPalette;
    Object.assign(colors, palette);
    localStorage.setItem("portfolio-theme", mode);
    document.documentElement.setAttribute("data-theme", mode);
    document.body.style.background = palette.background;
  }, [mode]);

  const palette = mode === "light" ? lightPalette : darkPalette;
  Object.assign(colors, palette);

  const theme = useMemo(() => createTheme({
    palette: {
      mode,
      background: { default: palette.background, paper: palette.surface },
      primary: { main: palette.accent },
      text: { primary: palette.white, secondary: palette.mutedText },
    },
    typography: {
      fontFamily: 'Inter, "Segoe UI", Arial, sans-serif',
      h3: { fontWeight: 800, letterSpacing: "-0.04em" },
      h4: { fontWeight: 800, letterSpacing: "-0.025em" },
      h5: { fontWeight: 700 },
      h6: { fontWeight: 700 },
      button: { fontWeight: 700, letterSpacing: "0.02em", textTransform: "none" },
    },
    shape: { borderRadius: 16 },
  }), [mode, palette.background, palette.surface, palette.accent, palette.white, palette.mutedText]);

  const toggleTheme = () => setMode((current) => (current === "dark" ? "light" : "dark"));

  return createElement(
    ThemeModeContext.Provider,
    { value: { mode, toggleTheme } },
    createElement(ThemeProvider, { theme }, children)
  );
};

export const useThemeMode = () => useContext(ThemeModeContext);

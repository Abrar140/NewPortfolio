import { createTheme } from "@mui/material/styles";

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

export const portfolioTheme = createTheme({
  palette: {
    mode: "dark",
    background: {
      default: colors.background,
      paper: colors.surface,
    },
    primary: {
      main: colors.accent,
    },
    text: {
      primary: colors.white,
      secondary: colors.mutedText,
    },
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
});

import { createTheme } from "@mui/material/styles";

export const colors = {
  background: "#121212",
  surface: "#1e1e1e",
  surfaceElevated: "#232020",
  accent: "#f39c12",
  accentHover: "#d68709",
  accentDarkText: "#000000",
  white: "#ffffff",
  mutedText: "#cccccc",
  timelineLine: "#333333",
};

export const shadows = {
  light: "0px 4px 20px rgba(255, 255, 255, 0.1)",
  strong: "0px 4px 20px rgba(255, 255, 255, 0.2)",
  image: "0 15px 30px rgba(0, 0, 0, 0.6)",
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
    },
  },
});

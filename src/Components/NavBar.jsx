import {
  AppBar,
  Toolbar,
  Typography,
  IconButton,
  Menu,
  MenuItem,
  useMediaQuery,
  useTheme,
  Box,
  Button,
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import LightModeOutlinedIcon from "@mui/icons-material/LightModeOutlined";
import DarkModeOutlinedIcon from "@mui/icons-material/DarkModeOutlined";
import { Link, NavLink } from "react-router-dom";
import { colors, useThemeMode } from "../theme";
import { useState } from "react";

const NavBar = () => {
  const [anchorEl, setAnchorEl] = useState(null);
  const { mode, toggleTheme } = useThemeMode();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));

  const handleMenuOpen = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  return (
    <AppBar
      position="sticky"
      sx={{
        top: 0,
        zIndex: 1100,
        backgroundColor:
          mode === "light"
            ? "rgba(245, 248, 252, 0.92)"
            : "rgba(8, 17, 31, 0.88)",
        backdropFilter: "blur(18px)",
        borderBottom: `1px solid ${colors.border}`,
        boxShadow: "0 8px 30px rgba(2, 8, 23, 0.18)",
      }}
    >
      <Toolbar
        sx={{
          maxWidth: "1180px",
          width: "100%",
          mx: "auto",
          minHeight: { xs: "68px", md: "76px" },
          px: { xs: 2, sm: 3 },
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <Typography
          component={Link}
          to="/"
          variant="h6"
          sx={{
            color: colors.white,
            textDecoration: "none",
            fontSize: { xs: "18px", md: "20px" },
            letterSpacing: "-0.02em",
          }}
        >
          Muhammad{" "}
          <Box component="span" sx={{ color: colors.accent }}>
            Abrar
          </Box>
        </Typography>

        {/* Desktop Navigation */}
        {!isMobile && (
          <Box sx={{ display: "flex", gap: 0.5, alignItems: "center" }}>
            <Button
              component={NavLink}
              to="/"
              color="inherit"
              sx={{
                fontSize: "15px",
                color: colors.mutedText,
                px: 1.5,
                borderRadius: "10px",
                "&.active": {
                  color: colors.accent,
                  backgroundColor: "rgba(56, 189, 248, 0.08)",
                },
                "&:hover": {
                  color: colors.white,
                  backgroundColor: "rgba(148, 163, 184, 0.08)",
                },
              }}
            >
              Home
            </Button>
            <Button
              component={NavLink}
              to="/introduction"
              color="inherit"
              sx={{
                fontSize: "15px",
                color: colors.mutedText,
                px: 1.5,
                borderRadius: "10px",
                "&.active": {
                  color: colors.accent,
                  backgroundColor: "rgba(56, 189, 248, 0.08)",
                },
                "&:hover": {
                  color: colors.white,
                  backgroundColor: "rgba(148, 163, 184, 0.08)",
                },
              }}
            >
              About Me
            </Button>
            <Button
              component={NavLink}
              to="/skills"
              color="inherit"
              sx={{
                fontSize: "15px",
                color: colors.mutedText,
                px: 1.5,
                borderRadius: "10px",
                "&.active": {
                  color: colors.accent,
                  backgroundColor: "rgba(56, 189, 248, 0.08)",
                },
                "&:hover": {
                  color: colors.white,
                  backgroundColor: "rgba(148, 163, 184, 0.08)",
                },
              }}
            >
              Skills
            </Button>
            <Button
              component={NavLink}
              to="/myprojects"
              color="inherit"
              sx={{
                fontSize: "15px",
                color: colors.mutedText,
                px: 1.5,
                borderRadius: "10px",
                "&.active": {
                  color: colors.accent,
                  backgroundColor: "rgba(56, 189, 248, 0.08)",
                },
                "&:hover": {
                  color: colors.white,
                  backgroundColor: "rgba(148, 163, 184, 0.08)",
                },
              }}
            >
              Projects
            </Button>
            <Button
              component={NavLink}
              to="/contact"
              color="inherit"
              sx={{
                fontSize: "15px",
                color: colors.mutedText,
                px: 1.5,
                borderRadius: "10px",
                "&.active": {
                  color: colors.accent,
                  backgroundColor: "rgba(56, 189, 248, 0.08)",
                },
                "&:hover": {
                  color: colors.white,
                  backgroundColor: "rgba(148, 163, 184, 0.08)",
                },
              }}
            >
              Contact Me
            </Button>
            {/* Theme Toggle Button */}
            <IconButton
              onClick={toggleTheme}
              sx={{
                ml: 1,
                width: 42,
                height: 42,
                color: colors.accent,
                border: `1px solid ${colors.border}`,
                backgroundColor:
                  mode === "light" ? "rgba(2, 132, 199, 0.10)" : "rgba(56, 189, 248, 0.10)",
              }}
              color="inherit"
              aria-label="toggle theme"
            >
              {mode === "dark" ? (
                <LightModeOutlinedIcon />
              ) : (
                <DarkModeOutlinedIcon />
              )}
            </IconButton>
          </Box>
        )}

        {/* Mobile Navigation */}
        {isMobile && (
          <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
            <IconButton
              color="inherit"
              aria-label="menu"
              onClick={handleMenuOpen}
              sx={{
                fontSize: "24px",
                color: colors.white,
                border: `1px solid ${colors.border}`,
                backgroundColor:
                  mode === "light"
                    ? "rgba(15, 23, 42, 0.04)"
                    : "rgba(148, 163, 184, 0.06)",
              }}
            >
              <MenuIcon />
            </IconButton>
            <IconButton
              onClick={toggleTheme}
              color="inherit"
              aria-label="toggle theme"
              sx={{
                width: 42,
                height: 42,
                color: colors.accent,
                border: `1px solid ${colors.border}`,
                backgroundColor:
                  mode === "light"
                    ? "rgba(2, 132, 199, 0.10)"
                    : "rgba(56, 189, 248, 0.10)",
              }}
            >
              {mode === "dark" ? <LightModeOutlinedIcon /> : <DarkModeOutlinedIcon />}
            </IconButton>
            <Menu
              anchorEl={anchorEl}
              open={Boolean(anchorEl)}
              onClose={handleMenuClose}
              sx={{ mt: "45px" }}
            >
              <MenuItem component={Link} to="/" onClick={handleMenuClose}>
                Home
              </MenuItem>
              <MenuItem
                component={Link}
                to="/introduction"
                onClick={handleMenuClose}
              >
                About Me
              </MenuItem>
              <MenuItem component={Link} to="/skills" onClick={handleMenuClose}>
                Skills
              </MenuItem>
              <MenuItem
                component={Link}
                to="/myprojects"
                onClick={handleMenuClose}
              >
                Projects
              </MenuItem>
              <MenuItem
                component={Link}
                to="/contact"
                onClick={handleMenuClose}
              >
                Contact Me
              </MenuItem>
              <MenuItem onClick={toggleTheme} sx={{ cursor: "pointer" }}>
                Toggle Theme
              </MenuItem>
            </Menu>
          </Box>
        )}
      </Toolbar>
    </AppBar>
  );
};

export default NavBar;

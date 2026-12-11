import React from "react";
import { Box, Typography, Button, Chip } from "@mui/material";
import { colors, shadows } from "../theme";

const Project = ({ project }) => {
  return (
    <Box
      sx={{
        background:
          `linear-gradient(145deg, ${colors.surface} 0%, ${colors.surfaceSoft || colors.surfaceElevated} 100%)`,
        border: `1px solid ${colors.border}`,
        borderRadius: "20px",
        padding: { xs: "1.5rem", md: "2rem" },
        textAlign: "left",
        boxShadow: shadows.light,
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        minHeight: "390px",
        height: "100%",
        transition:
          "transform 0.28s ease, border-color 0.28s ease, box-shadow 0.28s ease",
        "&:hover": {
          transform: "translateY(-6px)",
          borderColor: "rgba(56, 189, 248, 0.28)",
          boxShadow: shadows.strong,
        },
      }}
    >
      <Typography variant="h6" sx={{ fontWeight: 800, mb: 1.5, textAlign: "left" }}>
        {project.name}
      </Typography>
      <Typography variant="body2" sx={{ color: colors.accent, mb: 2, fontWeight: 700, textAlign: "left" }}>
        {project.category}
      </Typography>
      <Typography variant="body2" sx={{ mb: 2.5, color: colors.mutedText, lineHeight: 1.75, textAlign: "left" }}>
        {project.description}
      </Typography>

      {/* Display the languages */}
      <Box sx={{ mb: 2 }}>
        <Typography variant="body2" sx={{ fontWeight: 700, mb: 1.5, textAlign: "left" }}>
          Languages:
        </Typography>
        <Box>
          {project.languages.map((language, index) => (
            <Chip
              key={index}
              label={language}
              sx={{
                borderRadius: "999px",
                border: `1px solid ${colors.border}`,
                backgroundColor: "rgba(56, 189, 248, 0.08)",
                color: colors.accent,
                marginRight: "0.5rem",
                marginBottom: "0.5rem",
              }}
            />
          ))}
        </Box>
      </Box>

      {/* Render buttons only if the links exist */}
      {project.codeLink && (
        <Button
          variant="contained"
          sx={{
            backgroundColor: colors.accent,
            color: colors.accentDarkText,
            padding: "0.8rem 2rem",
            fontSize: "1rem",
            fontWeight: "bold",
            "&:hover": { backgroundColor: colors.accentHover },
            marginBottom: "1rem",
          }}
          href={project.codeLink}
          target="_blank"
        >
          View Code
        </Button>
      )}
      {project.activeLink && (
        <Button
          variant="contained"
          sx={{
            backgroundColor: colors.accent,
            color: colors.accentDarkText,
            padding: "0.8rem 2rem",
            fontSize: "1rem",
            fontWeight: "bold",
            "&:hover": { backgroundColor: colors.accentHover },
            marginBottom: "1rem",
          }}
          href={project.activeLink}
          target="_blank"
        >
          Active Link
        </Button>
      )}

      {project.videoLink && (
        <Button
          variant="outlined"
          sx={{
            borderColor: colors.accent,
            color: colors.accent,
            padding: "0.8rem 2rem",
            fontSize: "1rem",
            fontWeight: "bold",
            "&:hover": {
              borderColor: colors.accentHover,
              color: colors.accentHover,
            },
          }}
          href={project.videoLink}
          target="_blank"
        >
          View Video
        </Button>
      )}
    </Box>
  );
};

export default Project;

import React from "react";
import { Box, Typography, Button, Chip } from "@mui/material";
import { colors, shadows } from "../theme";

const Project = ({ project }) => {
  return (
    <Box
      sx={{
        backgroundColor: colors.surface,
        padding: "2rem",
        textAlign: "center",
        boxShadow: shadows.light,
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between", // Ensures equal spacing
        minHeight: "380px", // Optional, can be removed for fully flexible height
        height: "auto", // Allows height to be determined by content
        "&:hover": {
          boxShadow: shadows.strong,
        },
      }}
    >
      <Typography variant="h6" sx={{ fontWeight: "bold", mb: 2 }}>
        {project.name}
      </Typography>
      <Typography variant="body2" sx={{ color: colors.accent, mb: 2 }}>
        {project.category}
      </Typography>
      <Typography variant="body2" sx={{ mb: 2 }}>
        {project.description}
      </Typography>

      {/* Display the languages */}
      <Box sx={{ mb: 2 }}>
        <Typography variant="body2" sx={{ fontWeight: "bold", mb: 1 }}>
          Languages:
        </Typography>
        <Box>
          {project.languages.map((language, index) => (
            <Chip
              key={index}
              label={language}
              sx={{
                backgroundColor: colors.accent,
                color: colors.accentDarkText,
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
            "&:hover": { borderColor: colors.accentHover, color: colors.accentHover },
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

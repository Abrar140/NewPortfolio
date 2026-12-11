import { useState, useEffect } from "react";
import {
  Box,
  Typography,
  Button,
  IconButton,
  Stack,
} from "@mui/material";
import {
  LinkedIn,
  Email,
  Phone,
  GitHub,
  FileDownload,
  ContentCopy,
} from "@mui/icons-material";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { colors, shadows } from "../theme";

import AbrarImage from "./Abrar.png";
import CV from "./Abrar_CV.pdf";

const jobTitles = [
  "Junior Software Developer",
  "Java Developer",
  "Angular Developer",
  "Full Stack Developer",
  "MEAN Stack Developer",
  "MERN Stack Developer",
];

const typingSpeed = 100;
const pauseTime = 1500;

const Homepage = () => {
  const [text, setText] = useState("");
  const [titleIndex, setTitleIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);

  useEffect(() => {
    const currentTitle = jobTitles[titleIndex];

    if (charIndex < currentTitle.length) {
      const timeout = setTimeout(() => {
        setText((prev) => prev + currentTitle[charIndex]);
        setCharIndex((prev) => prev + 1);
      }, typingSpeed);
      return () => clearTimeout(timeout);
    } else {
      const timeout = setTimeout(() => {
        setText("");
        setCharIndex(0);
        setTitleIndex((prev) => (prev + 1) % jobTitles.length);
      }, pauseTime);
      return () => clearTimeout(timeout);
    }
  }, [charIndex, titleIndex]);

  const downloadCV = () => {
    const link = document.createElement("a");
    link.href = CV;
    link.download = "Muhammad_Abrar_CV.pdf";
    link.click();
  };

  const copyEmail = () => {
    navigator.clipboard.writeText("muhamadabraramjad@gmail.com");
    toast.success("Email copied to clipboard!");
  };

  return (
    <>
      <ToastContainer />

      <Box
        sx={{
          minHeight: "calc(100vh - 76px)",
          background:
            `radial-gradient(circle at 78% 18%, rgba(56, 189, 248, 0.12), transparent 28%), linear-gradient(135deg, ${colors.background} 0%, ${colors.surfaceSoft || colors.surface} 100%)`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          px: { xs: 2, sm: 3 },
          py: { xs: 6, md: 8 },
          overflow: "hidden",
        }}
      >
        <Box
          sx={{
            maxWidth: "1180px",
            width: "100%",
            display: "grid",
            gridTemplateColumns: { xs: "1fr", md: "minmax(0, 1.12fr) minmax(320px, 0.88fr)" },
            gap: { xs: 5, md: 8 },
            alignItems: "center",
          }}
        >
          {/* LEFT CONTENT */}
          <Box sx={{ position: "relative", zIndex: 1 }}>
            <Typography
              sx={{
                color: colors.accent,
                fontWeight: 600,
                letterSpacing: "0.18em",
                mb: 2,
                fontSize: { xs: "12px", sm: "13px" },
              }}
            >
              WELCOME TO MY PORTFOLIO
            </Typography>

            <Typography
              variant="h3"
              component="h1"
              sx={{
                color: colors.white,
                fontWeight: 800,
                lineHeight: 1.08,
                fontSize: { xs: "42px", sm: "56px", md: "64px" },
              }}
            >
              Hi, I am{" "}
              <Box component="span" sx={{ color: colors.accent }}>
                Muhammad Abrar
              </Box>
            </Typography>

            <Typography
              variant="h5"
              sx={{
                mt: 2,
                color: colors.accent,
                minHeight: "38px",
                fontWeight: 700,
                fontSize: { xs: "20px", sm: "24px" },
              }}
            >
              {text}
              <Box component="span" sx={{ opacity: 0.6 }}>|</Box>
            </Typography>

            <Typography
              sx={{
                mt: 3,
                color: colors.mutedText,
                maxWidth: "560px",
                lineHeight: 1.85,
                fontSize: { xs: "15px", md: "16px" },
              }}
            >
              Passionate Software Engineer with experience building and enhancing
              enterprise applications across frontend, backend, databases, and
              automated testing. I enjoy solving real-world problems and growing
              through continuous learning and collaborative development.
            </Typography>

            {/* SOCIAL ICONS */}
            <Stack direction="row" spacing={1.5} sx={{ mt: 4 }}>
              {[
                {
                  icon: <LinkedIn />,
                  link: "https://www.linkedin.com/in/muhammad-abrar-07315a290/",
                },
                {
                  icon: <Email />,
                  link: "mailto:muhamadabraramjad@gmail.com",
                },
                {
                  icon: <Phone />,
                  link: "tel:+923006241919",
                },
                {
                  icon: <GitHub />,
                  link: "https://github.com/Abrar140",
                },
              ].map((item, index) => (
                <IconButton
                  key={index}
                  href={item.link}
                  target="_blank"
                  sx={{
                    backgroundColor: "rgba(148, 163, 184, 0.08)",
                    color: colors.accent,
                    border: `1px solid ${colors.border}`,
                    width: 46,
                    height: 46,
                    transition: "0.3s",
                    "&:hover": {
                      backgroundColor: "rgba(56, 189, 248, 0.14)",
                      borderColor: "rgba(56, 189, 248, 0.38)",
                      transform: "translateY(-3px)",
                    },
                  }}
                >
                  {item.icon}
                </IconButton>
              ))}
            </Stack>

            {/* ACTION BUTTONS */}
            <Stack
              direction={{ xs: "column", sm: "row" }}
              spacing={2}
              sx={{ mt: 4 }}
            >
              <Button
                onClick={downloadCV}
                startIcon={<FileDownload />}
                sx={{
                  backgroundColor: colors.accent,
                  color: colors.background,
                  px: { xs: 3, sm: 4 },
                  py: 1.4,
                  borderRadius: "12px",
                  fontWeight: 700,
                  boxShadow: "0 10px 30px rgba(56, 189, 248, 0.16)",
                  "&:hover": {
                    backgroundColor: colors.accent,
                  },
                }}
              >
                Download CV
              </Button>

              <Button
                onClick={copyEmail}
                startIcon={<ContentCopy />}
                sx={{
                  border: `1px solid ${colors.accent}`,
                  borderRadius: "12px",
                  color: colors.accent,
                  px: { xs: 3, sm: 4 },
                  py: 1.4,
                  fontWeight: 700,
                  "&:hover": {
                    backgroundColor: colors.accent,
                    color: colors.background,
                  },
                }}
              >
                Copy Email
              </Button>
            </Stack>
          </Box>

          {/* RIGHT IMAGE */}
          <Box
            sx={{
              display: "flex",
              justifyContent: "center",
              position: "relative",
            }}
          >
            <Box
              sx={{
                position: "absolute",
                width: { xs: "290px", sm: "360px", md: "420px" },
                height: { xs: "290px", sm: "360px", md: "420px" },
                borderRadius: "50%",
                background: "radial-gradient(circle, rgba(56,189,248,0.16), transparent 68%)",
                filter: "blur(2px)",
              }}
            />
            <Box
              sx={{
                position: "relative",
                borderRadius: { xs: "28px", md: "36px" },
                overflow: "hidden",
                boxShadow: shadows.image,
                width: "100%",
                maxWidth: { xs: "300px", sm: "360px", md: "390px" },
                border: `1px solid ${colors.border}`,
                transform: { md: "rotate(1deg)" },
                "&:hover": { transform: { md: "rotate(0deg) translateY(-4px)" } },
                transition: "transform 0.35s ease",
              }}
            >
              <img
                src={AbrarImage}
                alt="Muhammad Abrar"
                style={{ width: "100%", display: "block", aspectRatio: "4 / 5", objectFit: "cover" }}
              />
            </Box>
          </Box>
        </Box>
      </Box>
    </>
  );
};

export default Homepage;
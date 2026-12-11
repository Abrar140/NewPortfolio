import { useState } from "react";
import { TextField, Button, Typography, Box, Grid } from "@mui/material";
import {
  Email,
  Phone,
  LocationOn,
  LinkedIn,
  GitHub,
} from "@mui/icons-material";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { SiLeetcode } from "react-icons/si";
import { colors, shadows } from "../theme";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.name && formData.email && formData.message) {
      const subject = encodeURIComponent(formData.name);
      const body = encodeURIComponent(formData.message);
      const mailtoLink = `mailto:muhamadabraramjad@gmail.com?subject=${subject}&body=${body}`;
  
      // Open the default email client
      window.location.href = mailtoLink;
  
      setFormData({ name: "", email: "", message: "" });
    } else {
      toast.error("Please fill in all fields correctly.");
    }
  };

  return (
    <Box
      sx={{
        background:
          `radial-gradient(circle at 50% 0%, rgba(56, 189, 248, 0.08), transparent 24%), ${colors.background}`,
        padding: { xs: "2rem 1rem", md: "4rem 2rem" },
        minHeight: "calc(100vh - 76px)",
        textAlign: "center",
      }}
    >
      <Box sx={{ maxWidth: "1180px", mx: "auto" }}>
        <ToastContainer />
        <Typography
          variant="caption"
          sx={{ marginBottom: 1.5, color: colors.accent, fontSize: "12px", letterSpacing: "0.16em", fontWeight: 800 }}
        >
          CONTACT
        </Typography>
        <Typography
          variant="h4"
          component="h1"
          sx={{ marginBottom: 1.5, color: colors.white, fontWeight: 800, fontSize: { xs: "32px", md: "42px" } }}
        >
          Get in Touch
        </Typography>
        <Typography variant="body1" sx={{ marginBottom: 5, color: colors.mutedText }}>
          Have a project in mind or just want to connect? Let's chat!
        </Typography>

        <Grid container spacing={{ xs: 4, md: 6 }} justifyContent="center">
          <Grid item xs={12} md={6}>
            <Box sx={{ textAlign: "left", color: colors.white }}>
              {[
                {
                  icon: (
                    <LocationOn
                      sx={{ color: colors.accent, fontSize: 30, marginRight: 2 }}
                    />
                  ),
                  title: "Location",
                  value: "Lahore, Pakistan",
                },
                {
                  icon: (
                    <Phone
                      sx={{ color: colors.accent, fontSize: 30, marginRight: 2 }}
                    />
                  ),
                  title: "Phone",
                  value: "+92 3006241919",
                },
                {
                  icon: (
                    <Email
                      sx={{ color: colors.accent, fontSize: 30, marginRight: 2 }}
                    />
                  ),
                  title: "Email",
                  value: "muhamadabraramjad@gmail.com",
                },
                {
                  icon: (
                    <LinkedIn
                      sx={{ color: colors.accent, fontSize: 30, marginRight: 2 }}
                    />
                  ),
                  title: "LinkedIn",
                  value: (
                    <a
      href="https://www.linkedin.com/in/muhammad-abrar-07315a290/"
      target="_blank"
      rel="noopener noreferrer"
      style={{ color: colors.white, textDecoration: "none" }}
    >
      muhammad-abrar-07315a290
    </a>
  ),




              },
              {
                icon: (
                  <GitHub
                    sx={{ color: colors.accent, fontSize: 30, marginRight: 2 }}
                  />
                ),
                title: "GitHub",
value: (
    <a
      href="https://github.com/Abrar140"
      target="_blank"
      rel="noopener noreferrer"
      style={{ color: colors.white, textDecoration: "none" }}
    >
      Abrar140
    </a>
  ),              },

               {
                icon: (
               <SiLeetcode
                   style={{ color: colors.accent, fontSize: 30, marginRight: 2 }}
               />
                ),
                title: "Leetcode",
 value: (
    <a
      href="https://leetcode.com/u/abrar140/"
      target="_blank"
      rel="noopener noreferrer"
      style={{ color: colors.white, textDecoration: "none" }}
    >
      abrar140
    </a>
  ),              },
            ].map((item, index) => (
              <Box
                key={index}
                sx={{ display: "flex", alignItems: "center", marginBottom: 3 }}
              >
                {item.icon}
                <Box>
                  <Typography variant="h6" sx={{ fontWeight: "bold" }}>
                    {item.title}
                  </Typography>
                  <Typography variant="body1">{item.value}</Typography>
                </Box>
              </Box>
            ))}
            </Box>
          </Grid>

          <Grid item xs={12} md={6}>
            <Box
              sx={{
                backgroundColor: colors.surfaceElevated,
                padding: { xs: "20px", sm: "30px" },
                borderRadius: "20px",
                border: `1px solid ${colors.border}`,
                boxShadow: shadows.strong,
              }}
            >
              <form onSubmit={handleSubmit}>
                <TextField
                  fullWidth
                  label="Name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  sx={{
                    marginBottom: 2,
                    backgroundColor: colors.surface,
                    borderRadius: "5px",
                    "& .MuiOutlinedInput-root": {
                      "& fieldset": { borderColor: colors.accent },
                      "&:hover fieldset": { borderColor: colors.accentHover },
                      "&.Mui-focused fieldset": { borderColor: colors.accent },
                    },
                    input: { color: colors.white },
                  }}
                  InputLabelProps={{ style: { color: colors.accent } }}
                  required
                />
                <TextField
                  fullWidth
                  label="Email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  sx={{
                    marginBottom: 2,
                    backgroundColor: colors.surface,
                    borderRadius: "5px",
                    "& .MuiOutlinedInput-root": {
                      "& fieldset": { borderColor: colors.accent },
                      "&:hover fieldset": { borderColor: colors.accentHover },
                      "&.Mui-focused fieldset": { borderColor: colors.accent },
                    },
                    input: { color: colors.white },
                  }}
                  InputLabelProps={{ style: { color: colors.accent } }}
                  required
                />
                <TextField
                  fullWidth
                  label="Message"
                  name="message"
                  multiline
                  rows={4}
                  value={formData.message}
                  onChange={handleChange}
                  sx={{
                    marginBottom: 2,
                    backgroundColor: colors.surface,
                    borderRadius: "5px",
                    "& .MuiOutlinedInput-root": {
                      "& fieldset": { borderColor: colors.accent },
                      "&:hover fieldset": { borderColor: colors.accentHover },
                      "&.Mui-focused fieldset": { borderColor: colors.accent },
                    },
                    input: { color: colors.white },
                  }}
                  InputLabelProps={{ style: { color: colors.accent } }}
                  required
                />

                <Button
                  type="submit"
                  variant="contained"
                  sx={{
                    backgroundColor: colors.accent,
                    color: colors.accentDarkText,
                    fontWeight: "bold",
                    padding: "12px 30px",
                    "&:hover": { backgroundColor: colors.accentHover },
                  }}
                >
                  Send Message
                </Button>
              </form>
            </Box>
          </Grid>
        </Grid>
      </Box>
    </Box>
  );
};

export default Contact;

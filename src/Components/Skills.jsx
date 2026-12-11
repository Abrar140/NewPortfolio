import {
  Box,
  Typography,
  Grid,
  Button,
  Card,
  CardContent,
} from "@mui/material";
import {
  SiJavascript,
  SiPython,
  SiC,
  SiCplusplus,
  SiHtml5,
  SiCss3,
  SiReact,
  SiExpress,
  SiNodedotjs,
  SiMysql,
  SiMongodb,
  SiGit,
  SiDocker,
  SiFigma,
  SiSupabase,
  SiNextdotjs,
  SiNestjs,
  SiPostgresql,
  SiDotnet,
  SiJira ,
} from "react-icons/si";
import { FaAngular } from "react-icons/fa6";
import { DiJava } from "react-icons/di"; // Java icon is in the 'di' collection
import { BiLogoVisualStudio } from "react-icons/bi"; // VSCode icon
import {
  PiMicrosoftWordLogo,
  PiMicrosoftExcelLogo,
  PiMicrosoftPowerpointLogo,
} from "react-icons/pi"; // Microsoft icons
import { useNavigate } from "react-router-dom";
import { colors, shadows } from "../theme";

const Skills = () => {
  const navigate = useNavigate();

  return (
    <Box
      sx={{
        background:
          `radial-gradient(circle at 50% 0%, rgba(56, 189, 248, 0.07), transparent 24%), ${colors.background}`,
        color: colors.white,
        minHeight: "100vh",
        px: { xs: 2, sm: 3, md: 4 },
        py: { xs: 6, md: 8 },
        textAlign: "center",
      }}
    >
      <Box sx={{ maxWidth: "1180px", mx: "auto" }}>
      <Typography variant="h6" sx={{ color: colors.accent, mb: 1.5, fontSize: "12px", letterSpacing: "0.16em" }}>
        SKILLS
      </Typography>
      <Typography variant="h4" component="h1" sx={{ fontWeight: 800, mb: 1.5, fontSize: { xs: "32px", md: "42px" } }}>
        What I Can Do
      </Typography>
      <Typography
        variant="body1"
        sx={{ maxWidth: "620px", mx: "auto", mb: 5, color: colors.mutedText, lineHeight: 1.8 }}
      >
        If you want any of the following services, please go to the contact
        section where you can find some of the platforms where I am available.
      </Typography>

      <Grid container spacing={{ xs: 3, md: 3.5 }} justifyContent="center">
        {/* Frontend Languages Block */}
        <Grid item xs={12} sm={6} md={4}>
          <Card
            sx={{
              backgroundColor: colors.surface,
              boxShadow: shadows.light,
              color: colors.accent,
              textAlign: "center",
              py: 3,
              borderRadius: "12px",
              "&:hover": {
                boxShadow: shadows.strong,
              },
            }}
          >
            <CardContent>
              <Typography variant="h6" sx={{ fontWeight: "bold", mb: 2 }}>
                Frontend Technologies
              </Typography>
              <Box
                sx={{
                  display: "flex",
                  justifyContent: "center",
                  gap: "1rem",
                  mb: 2,
                  color: colors.white,
                }}
              >
                <SiReact fontSize="2rem" title="React" />
<SiHtml5 fontSize="2rem" title="HTML5" />
<SiCss3 fontSize="2rem" title="CSS3" />
<SiJavascript fontSize="2rem" title="JavaScript" />
<SiNextdotjs fontSize="2rem" title="Next.js" />
<FaAngular fontSize="2rem" title="Angular" />
              </Box>
            </CardContent>
          </Card>
        </Grid>

        {/* Backend Technologies Block */}
        <Grid item xs={12} sm={6} md={4}>
          <Card
            sx={{
              backgroundColor: colors.surface,
              textAlign: "center",
              boxShadow: shadows.light,
              color: colors.accent,
              py: 3,
              borderRadius: "12px",
              "&:hover": {
                boxShadow: shadows.strong,
              },
            }}
          >
            <CardContent>
              <Typography variant="h6" sx={{ fontWeight: "bold", mb: 2 }}>
                Backend Technologies
              </Typography>
              <Box
                sx={{
                  display: "flex",
                  justifyContent: "center",
                  gap: "1rem",
                  mb: 2,
                  color: colors.white,
                }}
              >
                <SiNodedotjs fontSize="2rem" title="Node.js" />
                <SiExpress fontSize="2rem" title="Express" />
                <SiMongodb fontSize="2rem" title="MongoDB" />
                <SiSupabase fontSize="2rem" title="Supabase" />
                <SiNestjs fontSize="2rem" title="NestJS" />
                <SiDotnet fontSize="2rem" title=".NET" />
                <DiJava fontSize="2rem" title="Java" />
              </Box>
            </CardContent>
          </Card>
        </Grid>

        {/* Databases Block */}
        <Grid item xs={12} sm={6} md={4}>
          <Card
            sx={{
              backgroundColor: colors.surface,
              textAlign: "center",
              boxShadow: shadows.light,
              color: colors.accent,
              py: 3,
              borderRadius: "12px",
              "&:hover": {
                boxShadow: shadows.strong,
              },
            }}
          >
            <CardContent>
              <Typography variant="h6" sx={{ fontWeight: "bold", mb: 2 }}>
                Data Bases
              </Typography>
              <Box
                sx={{
                  display: "flex",
                  justifyContent: "center",
                  gap: "1rem",
                  mb: 2,
                  color: colors.white,
                }}
              >
                <SiMongodb fontSize="2rem"  title="MongoDB"/>
                <SiMysql fontSize="2rem"  title="MySQL"/>
                <SiSupabase fontSize="2rem"  title="Supabase"/>
                <SiPostgresql fontSize="2rem"  title="PostgreSQL"/>
              </Box>
            </CardContent>
          </Card>
        </Grid>

        {/* Programming Languages Block */}
        <Grid item xs={12} sm={6} md={4}>
          <Card
            sx={{
              backgroundColor: colors.surface,
              textAlign: "center",
              boxShadow: shadows.light,
              color: colors.accent,
              py: 3,
              borderRadius: "12px",
              "&:hover": {
                boxShadow: shadows.strong,
              },
            }}
          >
            <CardContent>
              <Typography variant="h6" sx={{ fontWeight: "bold", mb: 2 }}>
                Programming Languages
              </Typography>
              <Box
                sx={{
                  display: "flex",
                  justifyContent: "center",
                  gap: "1rem",
                  mb: 2,
                  color: colors.white,
                }}
              >
                <SiJavascript fontSize="2rem" title="JavaScript" />
                <SiPython fontSize="2rem" title="Python" />
                <DiJava fontSize="2rem" title="Java" />
                <SiC fontSize="2rem" title="C" />
                <SiCplusplus fontSize="2rem" title="C++" />
              </Box>
            </CardContent>
          </Card>
        </Grid>

        {/* Tools */}
        <Grid item xs={12} sm={6} md={4}>
          <Card
            sx={{
              backgroundColor: colors.surface,
              textAlign: "center",
              boxShadow: shadows.light,
              color: colors.accent,
              py: 3,
              borderRadius: "12px",
              "&:hover": {
                boxShadow: shadows.strong,
              },
            }}
          >
            <CardContent>
              <Typography variant="h6" sx={{ fontWeight: "bold", mb: 2 }}>
                Tools
              </Typography>
              <Box
                sx={{
                  display: "flex",
                  justifyContent: "center",
                  gap: "1rem",
                  mb: 2,
                  color: colors.white,
                }}
              >
                <SiGit fontSize="2rem"  title="Git"/>
                <SiDocker fontSize="2rem"  title="Docker"/>

                <BiLogoVisualStudio fontSize="2rem" title="Visual Studio" />
                <SiJira fontSize="2rem" title="Jira" />
              </Box>
            </CardContent>
          </Card>
        </Grid>

        {/* UI/UX Design */}
        <Grid item xs={12} sm={6} md={4}>
          <Card
            sx={{
              backgroundColor: colors.surface,
              textAlign: "center",
              boxShadow: shadows.light,
              color: colors.accent,
              py: 3,
              borderRadius: "12px",
              "&:hover": {
                boxShadow: shadows.strong,
              },
            }}
          >
            <CardContent>
              <Typography variant="h6" sx={{ fontWeight: "bold", mb: 2 }}>
                UI/UX Design
              </Typography>
              <Box
                sx={{
                  display: "flex",
                  justifyContent: "center",
                  gap: "1rem",
                  mb: 2,
                  color: colors.white,
                }}
              >
                <SiFigma fontSize="2rem" title="Figma" />
              </Box>
            </CardContent>
          </Card>
        </Grid>

        {/* Microsoft Tools */}
        <Grid item xs={12} sm={6} md={4}>
          <Card
            sx={{
              backgroundColor: colors.surface,
              textAlign: "center",
              boxShadow: shadows.light,
              color: colors.accent,
              py: 3,
              borderRadius: "12px",
              "&:hover": {
                boxShadow: shadows.strong,
              },
            }}
          >
            <CardContent>
              <Typography variant="h6" sx={{ fontWeight: "bold", mb: 2 }}>
                Microsoft Tools
              </Typography>
              <Box
                sx={{
                  display: "flex",
                  justifyContent: "center",
                  gap: "1rem",
                  mb: 2,
                  color: colors.white,
                }}
              >
                <PiMicrosoftWordLogo fontSize="2rem"  title="Microsoft Word"/>
                <PiMicrosoftExcelLogo fontSize="2rem"  title="Microsoft Excel"/>
                <PiMicrosoftPowerpointLogo fontSize="2rem"  title="Microsoft PowerPoint"/>
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      <Button
        variant="contained"
        onClick={() => navigate("/contact")}
        sx={{
          mt: 4,
          backgroundColor: colors.accent,
          color: colors.accentDarkText,
          padding: "0.8rem 2rem",
          fontSize: "1rem",
          fontWeight: "bold",
          "&:hover": { backgroundColor: colors.accentHover },
        }}
      >
        Talk to me
      </Button>
      </Box>
    </Box>
  );
};

export default Skills;

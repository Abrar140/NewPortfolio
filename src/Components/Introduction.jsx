import { useState } from "react";
import {
  Box,
  Typography,
  Grid,
  Button,
  Card,
  CardContent,
} from "@mui/material";
import Timeline from "./TimeLine";
import { colors } from "../theme";

const Resume = () => {
  const [activeTab, setActiveTab] = useState("biography");

  const tabs = [
    { id: "biography", label: "Biography" },
    { id: "education", label: "Education" },
    { id: "experience", label: "Experience" },
    { id: "achievements", label: "Achievements" },
    { id: "certificates", label: "Certificates" },
  ];

  const resumeData = {
    biography: [
      {
        title: "Introduction",
        description:
           "Hello! I’m Muhammad Abrar, a Software Engineering graduate from COMSATS University Islamabad and a Junior Software Developer at Contour Software. I am passionate about building reliable, scalable enterprise applications and solving real-world problems.\n\nMy experience spans Java, Angular, JavaScript, .NET, SQL Server, REST APIs, and automated API/UI testing with Karate and Cypress. I enjoy continuous learning, collaborative development, and writing maintainable software.",
      },
    ],
    education: [
      {
        title: "BS (Software Engineering)",
        university: "COMSATS University Lahore Campus",
        year: "2021 - 2025",
        description: "Graduated with a CGPA of 3.67.",
      },
      {
        title: "Intermediate (FSC Pre-Engineering)",
        university: "Superior Group of Colleges",
        year: "2019 - 2021",
        description: "Completed with 98%.",
      },
      {
        title: "Matriculation (Computer Science)",
        university: "Sapphire School of Learning",
        year: "2007 - 2019",
        description: "Completed with 94%.",
      },
    ],
    experience: [
      {
        title: "Junior Software Developer",
        university: "Contour Software",
        year: "May 2026 - Present",
        description: "Contributing to the development, enhancement, and maintenance of large-scale enterprise software applications. Working across frontend, backend, database, and testing activities using Java, Angular, JavaScript, 4GL, SQL Server, Karate, Cypress, Git, and REST APIs. Developed features for Classic CIS and CIS7 and performed debugging, API/UI testing, regression testing, integration testing, and defect resolution.",
      },
      {
        title: "Junior Software Engineer",
        university: "Harris Computer - NorthStar Utilities Solutions",
        year: "February 2026 - Present",
        description: "Working with NorthStar Utilities Solutions on enterprise utility software in a collaborative engineering environment.",
      },
      {
        title: "Software Engineer Intern",
        university: "Optima Geeks",
        year: "July 2025 - August 2025",
        description:
                  "During my internship at OG, I contributed to their chrome extension for website tracking. I worked on APIs and corrected them. Also, I became familiar with Next.js and Nest.js.",
      },
      {
        title: "Internship in Web Development",
        university: "Punjab Workers Welfare Fund",
        year: "2024 - 2025",
        description:
          "During my internship at PWWF, I contributed to digitalizing their systems by developing and managing the E-Letters and Academia Connect modules. I worked on streamlining the flow of letters across various departments, tracking their statuses, and managing organizational expenses. Additionally, I helped design web portals for admin, schools, and teachers while integrating a mobile application for students, enabling efficient management of courses, student progress, and resources.",
      },
      {
        title: "Software Engineering Trainee",
        university: "Contour Software",
        year: "September 2025 - April 2026",
        description: "Strengthened skills in .NET, Java, and Angular development. Contributed to Angular frontend development, unit testing, migration from Angular 17 to 19, .NET and Java backend APIs, and Java workflow testing.",
      },
    ],
    achievements: [
      {
        title: "Bronze Medal - BS Software Engineering",
        university: "COMSATS University Islamabad, Lahore Campus",
        year: "Nov 2025",
        description:
      "Awarded the Bronze Medal in recognition of outstanding academic performance throughout the Bachelor of Science in Software Engineering program. This honor reflects consistent dedication, strong technical skills, and high overall grades among the top-performing students in the department.",
      },

      {
        title: "First Position in FYP(Final Year Project) Competition",
        university: "COMSATS University Lahore Campus",
        year: "2025",
        description: "Secured first position in the FYP competition among all departments at CUI for the project 'Digital Governance Solution', It has two modules E-letters and Academia Connect.E-Letter is a web portal designed for the Punjab Workers Welfare Board (PWWB) to send , recive,  manage and track the flow of all letters in their organiztaion. Academia Connect is a comprehensive platform designed for the Punjab Workers Welfare Board (PWWB) to manage educational institutions and student progress effectively.",
      },
  
    ],
    certificates: [

      {
        title: "Bronze Medal - BS Software Engineering",
        university: "COMSATS University Islamabad, Lahore Campus",
        year: "Nov 2025",
        description:
      "Awarded the Bronze Medal in recognition of outstanding academic performance throughout the Bachelor of Science in Software Engineering program. This honor reflects consistent dedication, strong technical skills, and high overall grades among the top-performing students in the department.",
        link: "https://drive.google.com/file/d/19YwbmupvjWiBbxboTgk03l-ONp5-jsdu/view?usp=sharing",
      },
      {
        title: "First Position in FYP(Final Year Project) Competition",
        university: "COMSATS University Lahore Campus",
        year: " Jan 2025",
        description: "Secured first position in the FYP competition among all departments at CUI for the project 'Digital Governance Solution', It has two modules E-letters and Academia Connect.E-Letter is a web portal designed for the Punjab Workers Welfare Board (PWWB) to send , recive,  manage and track the flow of all letters in their organiztaion. Academia Connect is a comprehensive platform designed for the Punjab Workers Welfare Board (PWWB) to manage educational institutions and student progress effectively.",
        link:"https://drive.google.com/file/d/1UKO1hwvHDn3GSqwWAcAybf4F2b18FMlc/view",
      },
      {
  title: "Two-Day Advance Agile Workshop Certificate",
  university: "Contour Software (Contour Lahore)",
  year: "Jan 2026",
  description: "Awarded for successfully attending and completing the Two-Day Advance Agile Workshop held on 27–28 January at Contour Lahore. The workshop focused on hands-on, activity-driven learning covering Scrum, Extreme Programming (XP), and Kanban, with emphasis on advanced Agile mindset, backlog refinement, strategic prioritization, estimation, sprint execution, and proactive risk management.",
  link: "https://drive.google.com/file/d/1ajVO36O62j3LQNT5oKFLKoG1pMIZztfp/view?usp=sharing",
},
      {
        title: "Better Business Communication Certificate",
        university: "CONTOUR Software",
        year: "Jan 2026",
        description:"This certificate represents the acquisition of essential communication skills required for effective professional and business interactions.",
        link:"https://drive.google.com/file/d/1WoVCqFtpkzvETb1AZPZ183QtGqu3rfx6/view",
      },
      {
        title: "Better Business Communication Certificate",
        university: "CONTOUR Software",
        year: "Jan 2026",
      description:"This certification reflects proficiency in clear, structured, and professional communication practices.",
        link:  "https://drive.google.com/file/d/18qps65TPaQf-uMz7j_DbMZ6uVk20cxTD/view",
      },
      {
        title: "AI Fluency Certificate",
        university: "Contour Software",
        year: "Feb 2026",
        description: "Awarded the AI Fluency Certificate for demonstrating a comprehensive understanding of Artificial Intelligence concepts, tools, and applications, and for successfully integrating AI solutions into software development projects.",
        link: "https://drive.google.com/file/d/1ajVO36O62j3LQNT5oKFLKoG1pMIZztfp/view?usp=sharing",
      },
      {
        title: "AI Fluency: Framework & Foundations",
        university: "Professional Certification",
        year: "2026",
        description: "Certification covering foundational AI fluency, responsible AI frameworks, and practical use of AI concepts.",
      },
    ],
  };

  return (
    <Box
      sx={{
        backgroundColor: colors.background,
        color: colors.white,
        minHeight: "100vh",
        padding: { xs: "1rem", md: "2rem" },
        textAlign: "center",
      }}
    >
      <Typography variant="h4" sx={{ fontWeight: "bold", mb: 2 }}>
        Information About Me
      </Typography>

      {/* Tabs */}
      <Box
        sx={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          gap: "1rem",
          mb: 4,
        }}
      >
        {tabs.map((tab) => (
          <Button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            sx={{
              backgroundColor: activeTab === tab.id ? colors.accent : colors.surface,
              color: "white",
              px: { xs: 2, sm: 4 },
              py: 1,
              borderRadius: "20px",
              fontSize: { xs: "0.8rem", sm: "1rem" },
            }}
          >
            {tab.label}
          </Button>
        ))}
      </Box>

      {/* Content */}
      {activeTab === "experience" ? (
        <Timeline data={resumeData[activeTab]} />
      ) : (
        <Grid container spacing={3} justifyContent="center">
          {resumeData[activeTab]?.map((item, index) => (
            <Grid item xs={12} sm={8} md={6} key={index}>
              <Card
                sx={{
                  backgroundColor: colors.surface,
                  color: "white",
                  p: { xs: 2, md: 3 },
                  textAlign: "center",
                  borderRadius: "12px",
                }}
              >
                <CardContent>
                  <Typography variant="h6" sx={{ fontWeight: "bold" }}>
                    {item.title}
                  </Typography>
                  {item.university && (
                    <Typography variant="body2" sx={{ color: colors.accent }}>
                      {item.university}
                    </Typography>
                  )}
                  {item.year && (
                    <Typography
                      variant="body2"
                      sx={{
                        backgroundColor: colors.accent,
                        color: "black",
                        px: 2,
                        py: 0.5,
                        borderRadius: "10px",
                        display: "inline-block",
                        mt: 1,
                      }}
                    >
                      {item.year}
                    </Typography>


                  )}
                  <Typography
                    variant="body2"
                    sx={{ mt: 2, fontSize: { xs: "0.9rem", md: "1rem" } }}
                  >
                    {item.description}
                  </Typography>

                  {/* Download button ONLY for certificates */}
                  {activeTab === "certificates" && item.link && (
                    <Button
                      variant="contained"
                      sx={{
                        mt: 2,
                        backgroundColor: colors.accent,
                        color: "black",
                        borderRadius: "20px",
                        fontWeight: "bold",
                        textTransform: "none",
                        "&:hover": {
                          backgroundColor: colors.accentHover,
                        },
                      }}
                      href={item.link}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      View Certificate 
                    </Button>
                  )}
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      )}
    </Box>
  );
};

export default Resume;
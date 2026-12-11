import { Box, Typography, Card, CardContent } from "@mui/material";
import WorkOutlineIcon from "@mui/icons-material/WorkOutline";
import LocationOnOutlinedIcon from "@mui/icons-material/LocationOnOutlined";
import HomeWorkOutlinedIcon from "@mui/icons-material/HomeWorkOutlined";
import { colors, shadows } from "../theme";

const Timeline = ({ data }) => {
  return (
    <Box
      sx={{
        maxWidth: "920px",
        mx: "auto",
        position: "relative",
        px: { xs: 0, sm: 1 },
      }}
    >
      {/* Vertical line */}
      <Box
        sx={{
          position: "absolute",
          left: { xs: "10px", sm: "20px" },
          top: 0,
          bottom: 0,
          width: "1px",
          background: `linear-gradient(${colors.accent}, ${colors.timelineLine} 35%, ${colors.timelineLine})`,
        }}
      />

      {data.map((item, index) => {
        const previousItem = data[index - 1];
        const isMergedTrainee =
          item.title === "Software Engineering Trainee" &&
          previousItem?.title === "Junior Software Developer" &&
          item.university === "Contour Software" &&
          previousItem.university === "Contour Software";

        if (isMergedTrainee) {
          return null;
        }

        const nextItem = data[index + 1];
        const isContourPromotion =
          item.title === "Junior Software Developer" &&
          nextItem?.title === "Software Engineering Trainee" &&
          item.university === "Contour Software" &&
          nextItem.university === "Contour Software";

        if (isContourPromotion) {
          return (
            <Box
              key={index}
              sx={{
                display: "flex",
                alignItems: "flex-start",
                mb: 5,
                position: "relative",
              }}
            >
              <Box
                sx={{
                  width: 14,
                  height: 14,
                  borderRadius: "50%",
                  backgroundColor: colors.accent,
                  position: "absolute",
                  left: { xs: "4px", sm: "13px" },
                  top: "26px",
                  boxShadow: "0 0 0 6px rgba(56, 189, 248, 0.08)",
                }}
              />

              <Card
                sx={{
                  ml: { xs: 4.5, sm: 6 },
                  width: "calc(100% - 36px)",
                  backgroundColor: colors.surface,
                  color: colors.white,
                  borderRadius: "18px",
                  border: `1px solid ${colors.border}`,
                  boxShadow: "0 12px 34px rgba(2, 8, 23, 0.22)",
                  textAlign: "left",
                }}
              >
                <CardContent sx={{ p: { xs: 2.5, md: 3.5 } }}>
                  <Typography
                    variant="caption"
                    sx={{
                      color: colors.accent,
                      fontWeight: 800,
                      letterSpacing: "0.12em",
                    }}
                  >
                    CONTOUR SOFTWARE · CAREER GROWTH
                  </Typography>

                  <Box
                    sx={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "flex-start",
                      flexWrap: "wrap",
                      gap: 1.5,
                      mt: 1.5,
                    }}
                  >
                    <Box>
                      <Typography variant="h6" sx={{ fontWeight: 800 }}>
                        {item.title}
                      </Typography>
                      <Typography
                        variant="body2"
                        sx={{ color: colors.accent, mt: 0.5 }}
                      >
                        {item.university}
                      </Typography>
                    </Box>
                    <Typography
                      variant="caption"
                      sx={{
                        backgroundColor: colors.accent,
                        color: colors.accentDarkText,
                        px: 1.5,
                        py: 0.65,
                        borderRadius: "8px",
                        fontWeight: 800,
                      }}
                    >
                      {item.year}
                    </Typography>
                  </Box>

                  <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1, mt: 1.5 }}>
                    <Box sx={{ display: "flex", alignItems: "center", gap: 0.5, color: colors.mutedText }}>
                      <LocationOnOutlinedIcon sx={{ fontSize: 16, color: colors.accent }} />
                      <Typography variant="caption">{item.location}</Typography>
                    </Box>
                    <Box sx={{ display: "flex", alignItems: "center", gap: 0.5, color: colors.mutedText }}>
                      <HomeWorkOutlinedIcon sx={{ fontSize: 16, color: colors.accent }} />
                      <Typography variant="caption">{item.workMode}</Typography>
                    </Box>
                  </Box>

                  <Typography
                    variant="body2"
                    sx={{ mt: 2, lineHeight: 1.75, color: colors.mutedText }}
                  >
                    {item.description}
                  </Typography>

                  <Box
                    sx={{
                      mt: 3,
                      pt: 2.5,
                      borderTop: `1px solid ${colors.border}`,
                    }}
                  >
                    <Box
                      sx={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "flex-start",
                        flexWrap: "wrap",
                        gap: 1.5,
                      }}
                    >
                      <Box>
                        <Typography
                          variant="subtitle1"
                          sx={{ fontWeight: 800 }}
                        >
                          {nextItem.title}
                        </Typography>
                        <Typography
                          variant="body2"
                          sx={{ color: colors.accent, mt: 0.25 }}
                        >
                          {nextItem.university}
                        </Typography>
                      </Box>
                      <Typography
                        variant="caption"
                        sx={{
                          color: colors.mutedText,
                          border: `1px solid ${colors.border}`,
                          px: 1.5,
                          py: 0.65,
                          borderRadius: "8px",
                          fontWeight: 700,
                        }}
                      >
                        {nextItem.year}
                      </Typography>
                    </Box>

                    <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1, mt: 1.5 }}>
                      {nextItem.location && (
                        <Box sx={{ display: "flex", alignItems: "center", gap: 0.5, color: colors.mutedText }}>
                          <LocationOnOutlinedIcon sx={{ fontSize: 16, color: colors.accent }} />
                          <Typography variant="caption">{nextItem.location}</Typography>
                        </Box>
                      )}
                      {nextItem.workMode && (
                        <Box sx={{ display: "flex", alignItems: "center", gap: 0.5, color: colors.mutedText }}>
                          <HomeWorkOutlinedIcon sx={{ fontSize: 16, color: colors.accent }} />
                          <Typography variant="caption">{nextItem.workMode}</Typography>
                        </Box>
                      )}
                    </Box>

                    <Typography
                      variant="body2"
                      sx={{ mt: 2, lineHeight: 1.75, color: colors.mutedText }}
                    >
                      {nextItem.description}
                    </Typography>
                  </Box>
                </CardContent>
              </Card>
            </Box>
          );
        }

        return (
          <Box
            key={index}
            sx={{
              display: "flex",
              alignItems: "flex-start",
              mb: 5,
              position: "relative",
            }}
          >
            {/* Dot */}
            <Box
              sx={{
                width: 14,
                height: 14,
                borderRadius: "50%",
                backgroundColor: colors.accent,
                position: "absolute",
                left: { xs: "4px", sm: "13px" },
                top: "26px",
                boxShadow: "0 0 0 6px rgba(56, 189, 248, 0.08)",
              }}
            />

            {/* Card */}
            <Card
              sx={{
                ml: { xs: 4.5, sm: 6 },
                width: "calc(100% - 36px)",
                backgroundColor: colors.surface,
                color: colors.white,
                borderRadius: "18px",
                border: `1px solid ${colors.border}`,
                boxShadow: "0 12px 34px rgba(2, 8, 23, 0.22)",
                transition:
                  "transform 0.25s ease, border-color 0.25s ease, box-shadow 0.25s ease",
                "&:hover": {
                  transform: "translateY(-3px)",
                  borderColor: "rgba(56, 189, 248, 0.28)",
                  boxShadow: "0 16px 40px rgba(2, 8, 23, 0.3)",
                },
              }}
            >
              <CardContent sx={{ p: { xs: 2.5, md: 3.5 } }}>
                <Box
                  sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    flexWrap: "wrap",
                    gap: 1,
                  }}
                >
                  <Typography variant="h6" sx={{ fontWeight: "bold" }}>
                    {item.title}
                  </Typography>

                  <Typography
                    variant="caption"
                    sx={{
                      backgroundColor: colors.accent,
                      color: colors.accentDarkText,
                      px: 1.5,
                      py: 0.5,
                      borderRadius: "8px",
                      fontWeight: "bold",
                    }}
                  >
                    {item.year}
                  </Typography>
                </Box>

                <Box
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    gap: 1,
                    mt: 1,
                  }}
                >
                  <WorkOutlineIcon fontSize="small" sx={{ color: colors.accent }} />
                  <Typography variant="body2" sx={{ color: colors.accent }}>
                    {item.university}
                  </Typography>
                </Box>

                <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1, mt: 1.5 }}>
                  {item.location && (
                    <Box sx={{ display: "flex", alignItems: "center", gap: 0.5, color: colors.mutedText }}>
                      <LocationOnOutlinedIcon sx={{ fontSize: 16, color: colors.accent }} />
                      <Typography variant="caption">{item.location}</Typography>
                    </Box>
                  )}
                  {item.workMode && (
                    <Box sx={{ display: "flex", alignItems: "center", gap: 0.5, color: colors.mutedText }}>
                      <HomeWorkOutlinedIcon sx={{ fontSize: 16, color: colors.accent }} />
                      <Typography variant="caption">{item.workMode}</Typography>
                    </Box>
                  )}
                </Box>

                <Typography
                  variant="body2"
                  sx={{ mt: 2, lineHeight: 1.7, color: colors.mutedText }}
                >
                  {item.description}
                </Typography>
              </CardContent>
            </Card>
          </Box>
        );
      })}
    </Box>
  );
};

export default Timeline;




import React from "react";
import { Box, Typography, Grid, Container } from "@mui/material";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import FavoriteIcon from "@mui/icons-material/Favorite";
import NotificationsActiveIcon from "@mui/icons-material/NotificationsActive";
import GroupIcon from "@mui/icons-material/Group";

const CareFeatureCard = () => {
  const features = [
    {
      icon: <LocationOnIcon sx={{ color: "#22c55e", fontSize: 40 }} />,
      title: "Live Location Tracking",
      desc: "Real-time GPS monitoring with geo-fenced safe zones.",
    },
    {
      icon: <FavoriteIcon sx={{ color: "#ef4444", fontSize: 40 }} />,
      title: "Health Reminders",
      desc: "Medication alerts and health check-in notifications.",
    },
    {
      icon: <NotificationsActiveIcon sx={{ color: "#f59e0b", fontSize: 40 }} />,
      title: "Emergency SOS",
      desc: "One-touch emergency alerts to family and volunteers.",
    },
    {
      icon: <GroupIcon sx={{ color: "#7c3aed", fontSize: 40 }} />,
      title: "Community Network",
      desc: "Connect with local volunteers and caregivers.",
    },
  ];

  return (
    <Box sx={{ py: 8, backgroundColor: "#fff" }}>
      <Container maxWidth="lg">
        <Typography
          variant="h5"
          align="center"
          sx={{ fontWeight: "700", mb: 4, color: "#1e293b" }}
        >
          Comprehensive Elder Care Features
        </Typography>

        <Grid container spacing={4} justifyContent="center">
          {features.map((f, index) => (
            <Grid
              item
              xs={12}
              sm={6}
              md={3}
              key={index}
              sx={{ textAlign: "center" }}
            >
              <Box sx={{ mb: 1 }}>{f.icon}</Box>
              <Typography variant="subtitle1" sx={{ fontWeight: "600" }}>
                {f.title}
              </Typography>
              <Typography
                variant="body2"
                sx={{ color: "#475569", mt: 0.5, lineHeight: 1.5 }}
              >
                {f.desc}
              </Typography>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
};

export default CareFeatureCard;

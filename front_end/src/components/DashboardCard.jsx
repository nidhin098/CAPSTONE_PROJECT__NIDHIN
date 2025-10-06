import React from "react";
import { Box, Typography, Button, Container } from "@mui/material";

const DashboardCard = () => (
  <Box
    sx={{
      backgroundColor: "#eef6fe",
      textAlign: "center",
      py: 10,
    }}
  >
    <Container maxWidth="md">
      <Typography
        variant="h4"
        sx={{ fontWeight: "700", color: "#1e293b", mb: 1 }}
      >
        Safety & Care for Our Beloved Elders
      </Typography>

      <Typography
        variant="body1"
        sx={{ color: "#475569", mb: 4, lineHeight: 1.6 }}
      >
        Advanced location-aware safety platform designed for elderly individuals
        in Kerala, connecting them with their families and trusted community
        volunteers.
      </Typography>

      <Box sx={{ display: "flex", justifyContent: "center", gap: 2 }}>
        <Button
          variant="contained"
          sx={{
            backgroundColor: "#2563eb",
            color: "#fff",
            px: 3,
            py: 1,
            textTransform: "none",
            fontWeight: 600,
            borderRadius: "8px",
          }}
        >
          Get Started Today
        </Button>
        <Button
          variant="outlined"
          sx={{
            borderColor: "#2563eb",
            color: "#2563eb",
            px: 3,
            py: 1,
            textTransform: "none",
            fontWeight: 600,
            borderRadius: "8px",
          }}
        >
          Learn More
        </Button>
      </Box>
    </Container>
  </Box>
);

export default DashboardCard;

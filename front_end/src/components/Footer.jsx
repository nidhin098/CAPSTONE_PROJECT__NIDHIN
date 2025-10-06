import React from "react";
import { Box, Typography, Container } from "@mui/material";

const Footer = () => (
  <Box sx={{ backgroundColor: "#0f172a", color: "#e2e8f0", py: 4, mt: 4 }}>
    <Container maxWidth="lg" sx={{ textAlign: "center" }}>
      <Typography
        variant="h6"
        sx={{
          display: "inline-flex",
          alignItems: "center",
          gap: 1,
          fontWeight: "700",
          color: "#fff",
        }}
      >
        <Box
          sx={{
            backgroundColor: "#2563eb",
            color: "#fff",
            px: 1,
            py: 0.4,
            borderRadius: "6px",
            fontSize: "0.9rem",
          }}
        >
          EC
        </Box>{" "}
        ElderConnect Kerala
      </Typography>

      <Typography variant="body2" sx={{ mt: 1.5, color: "#94a3b8" }}>
        Empowering elderly individuals with safety, health, and community
        support across Kerala.
      </Typography>

      <Typography variant="caption" sx={{ mt: 2, display: "block", color: "#94a3b8" }}>
        © 2025 ElderConnect Kerala. All rights reserved. Made with ❤️ for our
        elders.
      </Typography>
    </Container>
  </Box>
);

export default Footer;

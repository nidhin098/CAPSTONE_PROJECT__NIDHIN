import React from "react";
import {
  AppBar,
  Box,
  Toolbar,
  Typography,
  Button,
  Container,
} from "@mui/material";
import { Link } from "react-router-dom"; // ✅ Import Link

const Appbar = () => (
  <AppBar
    position="static"
    sx={{
      backgroundColor: "#ffffff",
      color: "#1e293b",
      boxShadow: "0 1px 2px rgba(0,0,0,0.08)",
    }}
  >
    <Container maxWidth="lg">
      <Toolbar disableGutters sx={{ justifyContent: "space-between" }}>
        <Box sx={{ display: "flex", alignItems: "center" }}>
          <Box
            sx={{
              backgroundColor: "#2563eb",
              color: "white",
              fontWeight: "bold",
              fontSize: "0.9rem",
              px: 1.2,
              py: 0.6,
              borderRadius: "6px",
              mr: 1,
            }}
          >
            EC
          </Box>
          <Typography variant="h6" sx={{ fontWeight: "600" }}>
            ElderConnect Kerala
          </Typography>
          <Typography
            variant="body2"
            sx={{ ml: 1.5, color: "#64748b", fontSize: "0.85rem" }}
          >
            Caring for our elders
          </Typography>
        </Box>

        {/* 🌸 Sign In Button navigates to /login */}
        <Button
          variant="contained"
          component={Link}
          to="/login"
          sx={{
            backgroundColor: "#2563eb",
            textTransform: "none",
            borderRadius: "8px",
            px: 2.5,
            fontWeight: "500",
            "&:hover": { backgroundColor: "#1d4ed8" },
          }}
        >
          Sign In
        </Button>
      </Toolbar>
    </Container>
  </AppBar>
);

export default Appbar;

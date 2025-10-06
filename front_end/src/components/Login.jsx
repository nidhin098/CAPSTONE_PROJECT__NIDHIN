// src/pages/Login.jsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Box,
  Button,
  TextField,
  MenuItem,
  ToggleButton,
  ToggleButtonGroup,
  Typography,
  Paper,
} from "@mui/material";
import axios from "axios";
import ReCAPTCHA from "react-google-recaptcha";

const Login = () => {
  const [mode, setMode] = useState("login");
  const [form, setForm] = useState({
    username: "",
    password: "",
    role: "relative",
  });
  const [captchaVerified, setCaptchaVerified] = useState(false);

  const navigate = useNavigate();

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleCaptcha = (value) => setCaptchaVerified(!!value);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!captchaVerified && mode === "login") return alert("⚠️ Please verify the reCAPTCHA first!");

    try {
      if (mode === "login") {
        const adminCreds = { username: "admin@demo.com", password: "admin123" };
        const relativeCreds = { username: "relative@demo.com", password: "relative123" };

        if (form.username === adminCreds.username && form.password === adminCreds.password) {
          localStorage.setItem("token", "demo-admin-token");
          localStorage.setItem("role", "admin");
          navigate("/admin-dashboard");
          return;
        } else if (form.username === relativeCreds.username && form.password === relativeCreds.password) {
          localStorage.setItem("token", "demo-relative-token");
          localStorage.setItem("role", "relative");
          navigate("/relative-dashboard");
          return;
        }

        const res = await axios.post("http://localhost:3001/api/auth/login", form);
        if (res.data.usertoken) {
          localStorage.setItem("token", res.data.usertoken);
          localStorage.setItem("role", res.data.role);
          navigate(res.data.role === "relative" ? "/relative-dashboard" : "/admin-dashboard");
        }
      } else {
        await axios.post("http://localhost:3001/api/auth/signup", form);
        alert("✅ User created successfully, please login");
        setMode("login");
      }
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.message || "❌ Something went wrong");
    }
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        fontFamily: "Poppins, sans-serif",
        background: "radial-gradient(circle at top left, #bbdefb, #64b5f6, #1976d2)",
        overflow: "hidden",
        position: "relative",
      }}
    >
      {/* Animated Circles */}
      <Box
        sx={{
          position: "absolute",
          width: 300,
          height: 300,
          borderRadius: "50%",
          background: "rgba(255,255,255,0.15)",
          top: -50,
          left: -50,
          filter: "blur(100px)",
          animation: "float 10s ease-in-out infinite",
          "@keyframes float": {
            "0%, 100%": { transform: "translateY(0px)" },
            "50%": { transform: "translateY(30px)" },
          },
        }}
      />
      <Box
        sx={{
          position: "absolute",
          width: 200,
          height: 200,
          borderRadius: "50%",
          background: "rgba(255,255,255,0.1)",
          bottom: -40,
          right: -40,
          filter: "blur(80px)",
          animation: "float2 12s ease-in-out infinite",
          "@keyframes float2": {
            "0%, 100%": { transform: "translateY(0px)" },
            "50%": { transform: "translateY(-25px)" },
          },
        }}
      />

      <Paper
        elevation={12}
        sx={{
          width: "100%",
          maxWidth: 400,
          p: 5,
          borderRadius: 4,
          textAlign: "center",
          backgroundColor: "rgba(255, 255, 255, 0.95)",
          boxShadow: "0 20px 40px rgba(0,0,0,0.2)",
          backdropFilter: "blur(12px)",
        }}
      >
        {/* ✨ Updated Title */}
        <Typography
          variant="h4"
          sx={{
            mb: 1,
            fontWeight: 500, // decreased boldness
            background: "linear-gradient(to right, #4fc3f7, #0288d1)", // softer gradient
            WebkitBackgroundClip: "text",
            color: "transparent",
            letterSpacing: 1,
          }}
        >
          ElderConnect
        </Typography>

        <Typography variant="subtitle1" sx={{ mb: 3, color: "#555" }}>
          {mode === "login" ? "Welcome back! Please login." : "Create your account below."}
        </Typography>

        {/* Toggle */}
        <ToggleButtonGroup
          value={mode}
          exclusive
          onChange={(e, newMode) => newMode && setMode(newMode)}
          fullWidth
          sx={{ mb: 3, borderRadius: 2, background: "#f1f1f1" }}
        >
          <ToggleButton value="login" sx={{ textTransform: "none", fontWeight: 600 }}>
            Login
          </ToggleButton>
          <ToggleButton value="signup" sx={{ textTransform: "none", fontWeight: 600 }}>
            Signup
          </ToggleButton>
        </ToggleButtonGroup>

        <form onSubmit={handleSubmit}>
          <TextField
            fullWidth
            label="Username"
            variant="outlined"
            name="username"
            value={form.username}
            onChange={handleChange}
            margin="normal"
            sx={{ "& .MuiOutlinedInput-root": { borderRadius: 2 } }}
          />
          <TextField
            fullWidth
            type="password"
            label="Password"
            variant="outlined"
            name="password"
            value={form.password}
            onChange={handleChange}
            margin="normal"
            sx={{ "& .MuiOutlinedInput-root": { borderRadius: 2 } }}
          />

          {mode === "signup" && (
            <TextField
              select
              fullWidth
              label="Role"
              name="role"
              value={form.role}
              onChange={handleChange}
              margin="normal"
              sx={{ "& .MuiOutlinedInput-root": { borderRadius: 2 } }}
            >
              <MenuItem value="admin">Admin</MenuItem>
              <MenuItem value="relative">Relative</MenuItem>
            </TextField>
          )}

          {mode === "login" && (
            <Box sx={{ mt: 2, mb: 2, display: "flex", justifyContent: "center" }}>
              <ReCAPTCHA
                sitekey="6Le5cuArAAAAAIkwXa3YOTZz2NT4IfexOEKWJpc9"
                onChange={handleCaptcha}
              />
            </Box>
          )}

          <Button
            fullWidth
            variant="contained"
            type="submit"
            sx={{
              mt: 3,
              py: 1.3,
              fontSize: "1rem",
              fontWeight: 600,
              borderRadius: 3,
              textTransform: "none",
              background: "linear-gradient(90deg, #4fc3f7, #0288d1)",
              boxShadow: "0 5px 15px rgba(0,0,0,0.2)",
              transition: "all 0.3s ease",
              "&:hover": {
                background: "linear-gradient(90deg, #0288d1, #01579b)",
                transform: "translateY(-2px)",
                boxShadow: "0 8px 20px rgba(0,0,0,0.25)",
              },
            }}
          >
            {mode === "login" ? "Login" : "Sign Up"}
          </Button>
        </form>

        {mode === "login" && (
          <Typography sx={{ mt: 2, fontSize: "0.9rem", color: "#555" }}>
            Don’t have an account?{" "}
            <span
              onClick={() => setMode("signup")}
              style={{ color: "#0288d1", cursor: "pointer", fontWeight: 500 }}
            >
              Sign up
            </span>
          </Typography>
        )}
      </Paper>
    </Box>
  );
};

export default Login;

import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Box, Button, TextField, MenuItem } from "@mui/material";
import axios from "axios";

const Signup = () => {
  const [form, setForm] = useState({
    username: "",
    password: "",
    role: "relative" // default role
  });

  const navigate = useNavigate();

  const handleChange = (e) => { 
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSignup = async (e) => {
    e.preventDefault();
    if (!captchaVerified) {
      alert("⚠️ Please verify the reCAPTCHA first!");
      return;
    }
    try {
      await axios.post("http://localhost:3001/api/auth/signup", form);
      alert("✅ User created successfully, please login");
      navigate("/login");
    } catch (err) {
      console.error(err);
      alert("❌ Signup failed");
    }
  };

  return (
    <Box sx={{ maxWidth: 400, mx: "auto", mt: 10, p: 3, boxShadow: 3, borderRadius: 2, backgroundColor: "#f0f9ff" }}>
      <h2 style={{ textAlign: "center", color: "#0d6efd" }}>Kerala ElderCare Signup</h2>
      <form onSubmit={handleSignup}>
        <TextField
          fullWidth
          label="Username"
          name="username"
          value={form.username}
          onChange={handleChange}
          margin="normal"
        />
        <TextField
          fullWidth
          type="password"
          label="Password"
          name="password"
          value={form.password}
          onChange={handleChange}
          margin="normal"
        />
        <TextField
          select
          fullWidth
          label="Role"
          name="role"
          value={form.role}
          onChange={handleChange}
          margin="normal"
        >
          <MenuItem value="admin">Admin</MenuItem>
          <MenuItem value="relative">Relative</MenuItem>
        </TextField>
        {/* Google reCAPTCHA */}
        <Box sx={{ mt: 2, mb: 2, display: "flex", justifyContent: "center" }}>
          <ReCAPTCHA
            sitekey="6Le5cuArAAAAAIkwXa3YOTZz2NT4IfexOEKWJpc9"
            onChange={handleCaptcha}
          />
        </Box>
        <Button fullWidth variant="contained" type="submit" sx={{ mt: 2, backgroundColor: "#0d6efd" }}>
          Signup
        </Button>
      </form>
    </Box>
  );
};

export default Signup;

// src/pages/RelativeDashboard.jsx
import React, { useEffect, useState } from "react";
import {
  Box,
  Typography,
  Card,
  CardContent,
  Grid,
  Divider,
  Button,
  TextField,
} from "@mui/material";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import LocalHospitalIcon from "@mui/icons-material/LocalHospital";
import MedicationIcon from "@mui/icons-material/Medication";

const RelativeDashboard = () => {
  const [time, setTime] = useState("");
  const [reminders, setReminders] = useState([
    { text: "Call Amma at 7pm", time: "7:00 PM" },
  ]);
  const [reminderInput, setReminderInput] = useState("");
  const [reminderTime, setReminderTime] = useState("");

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTime(
        now.toLocaleString("en-IN", {
          weekday: "long",
          hour: "2-digit",
          minute: "2-digit",
          day: "numeric",
          month: "long",
          year: "numeric",
        })
      );
    };
    updateTime();
    const timer = setInterval(updateTime, 60000);
    return () => clearInterval(timer);
  }, []);

  const alertsFeed = [
    { type: "Emergency SOS", location: "Thiruvananthapuram", time: "2 min ago" },
    { type: "Zone Exit", location: "Kochi", time: "15 min ago" },
    { type: "Medication Missed", location: "Kozhikode", time: "1 hour ago" },
  ];

  const handleAddReminder = (e) => {
    e.preventDefault();
    if (!reminderInput) return;
    setReminders([...reminders, { text: reminderInput, time: reminderTime }]);
    setReminderInput("");
    setReminderTime("");
  };

  return (
    <Box sx={{ p: { xs: 2, md: 4 }, fontFamily: "Poppins, sans-serif", background: "#f0f4f8", minHeight: "100vh" }}>
      <Box sx={{ width: { xs: "100%", md: "95%" }, mx: "auto" }}>
        {/* Header */}
        <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", mb: 4 }}>
          <Box>
            <Typography
              sx={{
                fontSize: { xs: "1.8rem", md: "2.5rem" },
                fontWeight: 600,
                background: "linear-gradient(to right, #42a5f5, #1e88e5)",
                WebkitBackgroundClip: "text",
                color: "transparent",
              }}
            >
              ElderConnect Dashboard
            </Typography>
            <Typography sx={{ color: "#555", fontSize: "1rem" }}>
              Monitoring your elder’s health and safety
            </Typography>
            <Typography sx={{ color: "#888", fontSize: "0.85rem", mt: 0.5 }}>
              {time}
            </Typography>
          </Box>
          <Button
            variant="contained"
            sx={{
              background: "linear-gradient(to right, #42a5f5, #1e88e5)",
              textTransform: "none",
              px: 3,
              py: 1,
              borderRadius: 2,
              fontWeight: 500,
              "&:hover": { background: "linear-gradient(to right, #1e88e5, #1565c0)" },
            }}
          >
            Refresh Data
          </Button>
        </Box>

        {/* Alerts Feed */}
        <Card sx={{ borderRadius: 3, boxShadow: 3, mb: 4, background: "#f5faff" }}>
          <CardContent>
            <Typography sx={{ fontSize: "1.25rem", fontWeight: 600, mb: 2, color: "#1976d2" }}>
              🔔 Alerts Feed
            </Typography>
            {alertsFeed.map((alert, i) => (
              <Box
                key={i}
                sx={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  borderRadius: 2,
                  p: 1.5,
                  mb: 1,
                  backgroundColor: i === 0 ? "#e53935" : i === 1 ? "#fbc02d" : "#1e88e5",
                  color: i === 1 ? "#333" : "#fff",
                  boxShadow: 1,
                }}
              >
                <Box>
                  <Typography sx={{ fontWeight: 600 }}>{alert.type}</Typography>
                  <Typography sx={{ fontSize: "0.9rem" }}>Location: {alert.location}</Typography>
                </Box>
                <Typography sx={{ fontSize: "0.85rem", opacity: 0.85 }}>{alert.time}</Typography>
              </Box>
            ))}
          </CardContent>
        </Card>

        {/* Reminders */}
        <Card sx={{ borderRadius: 3, boxShadow: 3, mb: 4, background: "#e3f2fd" }}>
          <CardContent>
            <Typography sx={{ fontSize: "1.25rem", fontWeight: 600, mb: 2, color: "#1976d2" }}>
              📅 Reminders & Notifications
            </Typography>
            <form onSubmit={handleAddReminder} style={{ marginBottom: 16 }}>
              <Grid container spacing={2} alignItems="center">
                <Grid item xs={12} md={7}>
                  <TextField
                    fullWidth
                    label="Reminder"
                    value={reminderInput}
                    onChange={(e) => setReminderInput(e.target.value)}
                    placeholder="E.g. Call Amma at 7pm"
                  />
                </Grid>
                <Grid item xs={12} md={3}>
                  <TextField
                    fullWidth
                    label="Time"
                    value={reminderTime}
                    onChange={(e) => setReminderTime(e.target.value)}
                    placeholder="E.g. 7:00 PM"
                  />
                </Grid>
                <Grid item xs={12} md={2}>
                  <Button
                    type="submit"
                    variant="contained"
                    sx={{
                      background: "linear-gradient(to right, #42a5f5, #1e88e5)",
                      textTransform: "none",
                      fontWeight: 600,
                      borderRadius: 2,
                    }}
                  >
                    Add
                  </Button>
                </Grid>
              </Grid>
            </form>
            <Divider sx={{ mb: 2 }} />
            <Grid container spacing={2}>
              {reminders.map((rem, i) => (
                <Grid item xs={12} sm={6} md={4} key={i}>
                  <Card sx={{ borderRadius: 2, boxShadow: 2, p: 2, background: "#fff", minHeight: 80 }}>
                    <Typography sx={{ fontWeight: 600 }}>{rem.text}</Typography>
                    <Typography sx={{ color: "#1976d2", fontWeight: 500 }}>{rem.time}</Typography>
                  </Card>
                </Grid>
              ))}
            </Grid>
            <Typography sx={{ color: "#888", fontSize: "0.85rem", mt: 2 }}>
              * Push/email notifications coming soon!
            </Typography>
          </CardContent>
        </Card>

        {/* Location View */}
        <Card sx={{ borderRadius: 3, boxShadow: 3, mb: 4 }}>
          <CardContent>
            <Typography variant="h6" sx={{ display: "flex", alignItems: "center", fontWeight: 600, color: "#2e7d32", mb: 2 }}>
              <LocationOnIcon sx={{ mr: 1 }} /> Elder Location
            </Typography>
            <Box sx={{ width: "100%", height: { xs: "200px", md: "300px" }, borderRadius: 2, overflow: "hidden" }}>
              <iframe
                title="Elder Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3890.123456789!2d76.2673!3d9.9312!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3b07c123456789ab%3A0xc123456789abcdef!2sThiruvananthapuram!5e0!3m2!1sen!2sin!4v1696543210000!5m2!1sen!2sin"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
              ></iframe>
            </Box>
          </CardContent>
        </Card>

        {/* Medicine & Health */}
        <Grid container spacing={3}>
          <Grid item xs={12} md={6}>
            <Card sx={{ borderRadius: 3, boxShadow: 3, background: "linear-gradient(135deg, #c8e6c9, #e8f5e9)" }}>
              <CardContent>
                <Typography variant="h6" sx={{ display: "flex", alignItems: "center", fontWeight: 600, color: "#2e7d32", mb: 2 }}>
                  <MedicationIcon sx={{ mr: 1 }} /> Medicine Times
                </Typography>
                <Box sx={{ pl: 1 }}>
                  <Typography>• Morning: 8:00 AM</Typography>
                  <Typography>• Afternoon: 1:00 PM</Typography>
                  <Typography>• Evening: 7:00 PM</Typography>
                </Box>
              </CardContent>
            </Card>
          </Grid>

          <Grid item xs={12} md={6}>
            <Card sx={{ borderRadius: 3, boxShadow: 3, background: "linear-gradient(135deg, #ffcdd2, #ffebee)" }}>
              <CardContent>
                <Typography variant="h6" sx={{ display: "flex", alignItems: "center", fontWeight: 600, color: "#c62828", mb: 2 }}>
                  <LocalHospitalIcon sx={{ mr: 1 }} /> Hospital Visits & Prescriptions
                </Typography>
                <Typography variant="body2" sx={{ lineHeight: 1.8 }}>
                  Last Visit: 20 Sept 2025 <br />
                  Doctor: <strong>Dr. Nair</strong> <br />
                  Prescription: <strong>BP Medicine</strong> <br />
                  Next Appointment: <strong>15 Oct 2025</strong>
                </Typography>
              </CardContent>
            </Card>
          </Grid>

          <Grid item xs={12}>
            <Card sx={{ borderRadius: 3, boxShadow: 3, background: "linear-gradient(135deg, #fff3e0, #fff8e1)" }}>
              <CardContent>
                <Typography variant="h6" sx={{ display: "flex", alignItems: "center", fontWeight: 600, color: "#ef6c00", mb: 2 }}>
                  <AccessTimeIcon sx={{ mr: 1 }} /> Recent Activity
                </Typography>
                <Typography sx={{ color: "#555" }}>
                  • 08:00 AM: Morning medicine taken <br />
                  • 12:30 PM: Lunch consumed <br />
                  • 03:00 PM: Short walk in garden
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      </Box>
    </Box>
  );
};

export default RelativeDashboard;

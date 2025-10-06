  // Mock health card data
  const healthCard = {
    patient: "Suresh Nair",
    age: 72,
    lastVisit: "20 Sept 2025",
    doctor: "Dr. Nair",
    prescription: "BP Medicine",
    nextAppointment: "15 Oct 2025",
    notes: "Monitor blood pressure daily."
  };
import React, { useState, useEffect } from "react";
import {
  Box,
  Typography,
  Card,
  CardContent,
  Grid,
  Tabs,
  Tab,
  Button,
  Divider,
  TextField,
  MenuItem,
} from "@mui/material";
import { useNavigate } from "react-router-dom";

const AdminDashboard = () => {
  const [tab, setTab] = useState(0);
  const [currentTime, setCurrentTime] = useState("");
  const [savedRecords, setSavedRecords] = useState([]);
  const navigate = useNavigate();

  // ✅ Logout Handler
  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    navigate("/login");
  };

  useEffect(() => {
    const updateTime = () => {
      const date = new Date();
      const formattedDate = date.toLocaleString("en-IN", {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      });
      setCurrentTime(formattedDate);
    };
    updateTime();
    const timer = setInterval(updateTime, 60000);
    return () => clearInterval(timer);
  }, []);

  const metricData = [
    { value: "1,234", label: "Total Users", growth: "+12% this month", color: ["#42a5f5", "#1e88e5"] },
    { value: "892", label: "Active Today", growth: "+5% from yesterday", color: ["#66bb6a", "#43a047"] },
    { value: "12", label: "Active Alerts", growth: "2 high priority", color: ["#ffa726", "#fb8c00"] },
    { value: "3", label: "Emergencies", growth: "1 requires attention", color: ["#ef5350", "#e53935"] },
  ];

  const alertData = [
    { type: "Emergency SOS", user: "Rajesh Kumar - Thiruvananthapuram", time: "2 min ago", bg: "#e53935" },
    { type: "Zone Exit", user: "Kamala Devi - Kochi", time: "15 min ago", bg: "#fbc02d", color: "#333" },
    { type: "Medication Missed", user: "Suresh Nair - Kozhikode", time: "1 hour ago", bg: "#1e88e5" },
  ];

  const statusData = [
    { label: "Server Health", status: "Excellent", color: "#4caf50" },
    { label: "Database", status: "Online", color: "#4caf50" },
    { label: "GPS Services", status: "Degraded", color: "#ffa726" },
    { label: "SMS Gateway", status: "Active", color: "#4caf50" },
  ];

  // ✅ Health Card State
  const [healthForm, setHealthForm] = useState({
    patientName: "",
    age: "",
    condition: "",
    bloodPressure: "",
    sugarLevel: "",
    medicine: "",
    diagnosis: "",
    doctorNotes: "",
  });

  const handleHealthChange = (e) => {
    setHealthForm({ ...healthForm, [e.target.name]: e.target.value });
  };

  return (
    <Box
      sx={{
        background: "linear-gradient(135deg, #f8faff, #e3f2fd)",
        minHeight: "100vh",
        p: { xs: 2, md: 4 },
        fontFamily: "Poppins, sans-serif",
        display: "flex",
        justifyContent: "center",
      }}
    >
      <Box sx={{ width: "100%", maxWidth: "1200px", display: "flex", flexDirection: "column" }}>
        {/* 🌸 Header */}
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            flexWrap: "wrap",
            alignItems: "center",
            mb: 3,
          }}
        >
          <Box>
            <Typography sx={{ fontSize: "1.8rem", fontWeight: 700, color: "#1565c0" }}>
              ElderConnect
            </Typography>
            <Typography sx={{ fontSize: "1.1rem", color: "#555" }}>Admin Dashboard</Typography>
            <Typography sx={{ fontSize: "0.9rem", color: "#777", mt: 0.3 }}>{currentTime}</Typography>
          </Box>

          <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
            <Box sx={{ textAlign: "right" }}>
              <Typography sx={{ fontSize: "0.9rem", color: "#555" }}>Role: Admin</Typography>
              <Typography sx={{ fontWeight: 600, color: "#1565c0" }}>Welcome, Admin</Typography>
            </Box>
            <Button
              variant="contained"
              onClick={handleLogout}
              sx={{
                backgroundColor: "#ef5350",
                textTransform: "none",
                "&:hover": { backgroundColor: "#e53935" },
              }}
            >
              Logout
            </Button>
          </Box>
        </Box>

        {/* 🌸 Tabs */}
        <Tabs
          value={tab}
          onChange={(e, newValue) => setTab(newValue)}
          textColor="primary"
          indicatorColor="primary"
          centered
          sx={{
            backgroundColor: "white",
            borderRadius: 2,
            mb: 3,
            boxShadow: 1,
          }}
        >
          <Tab label="System Overview" />
          <Tab label="Doctor's Console" />
        </Tabs>

        <Divider sx={{ mb: 3 }} />

        {/* 🌸 Tab 1: System Overview */}
        {tab === 0 && (
          <>
            <Box sx={{ textAlign: "center", mb: 4 }}>
              <Typography sx={{ fontSize: "1.6rem", fontWeight: 600, color: "#1e88e5" }}>
                Good Morning, Admin 👋
              </Typography>
              <Typography sx={{ color: "#666" }}>
                Here's your system overview and key metrics
              </Typography>
            </Box>

            {/* Metrics Section */}
            <Grid container spacing={3} sx={{ mb: 4 }}>
              {metricData.map((m, i) => (
                <Grid item xs={12} sm={6} md={3} key={i}>
                  <Card
                    sx={{
                      textAlign: "center",
                      color: "#fff",
                      borderRadius: 3,
                      background: `linear-gradient(135deg, ${m.color[0]}, ${m.color[1]})`,
                      boxShadow: 3,
                    }}
                  >
                    <CardContent>
                      <Typography sx={{ fontSize: "2rem", fontWeight: 700 }}>{m.value}</Typography>
                      <Typography sx={{ fontSize: "1rem" }}>{m.label}</Typography>
                      <Typography sx={{ fontSize: "0.9rem", opacity: 0.9 }}>{m.growth}</Typography>
                    </CardContent>
                  </Card>
                </Grid>
              ))}
            </Grid>

            {/* Health Card (Doctor's Section) */}
            <Card sx={{ borderRadius: 3, boxShadow: 3, mb: 4 }}>
              <CardContent>
                <Typography variant="h6" sx={{ color: '#1565c0', fontWeight: 600, mb: 2 }}>
                  Health Card (Doctor's Notes)
                </Typography>
                <Typography><b>Patient:</b> {healthCard.patient}</Typography>
                <Typography><b>Age:</b> {healthCard.age}</Typography>
                <Typography><b>Last Visit:</b> {healthCard.lastVisit}</Typography>
                <Typography><b>Doctor:</b> {healthCard.doctor}</Typography>
                <Typography><b>Prescription:</b> {healthCard.prescription}</Typography>
                <Typography><b>Next Appointment:</b> {healthCard.nextAppointment}</Typography>
                <Typography><b>Notes:</b> {healthCard.notes}</Typography>
              </CardContent>
            </Card>
            <Grid container spacing={3}>
              <Grid item xs={12} md={8}>
                <Card sx={{ borderRadius: 3, boxShadow: 3 }}>
                  <CardContent>
                    <Typography sx={{ fontSize: "1.2rem", fontWeight: 600, mb: 2, color: "#333" }}>
                      Recent Alerts
                    </Typography>
                    {alertData.map((a, i) => (
                      <Box
                        key={i}
                        sx={{
                          display: "flex",
                          justifyContent: "space-between",
                          alignItems: "center",
                          borderRadius: 2,
                          p: 1.5,
                          mb: 1,
                          backgroundColor: a.bg,
                          color: a.color || "#fff",
                        }}
                      >
                        <Box>
                          <Typography sx={{ fontWeight: 600 }}>{a.type}</Typography>
                          <Typography sx={{ fontSize: "0.9rem" }}>{a.user}</Typography>
                        </Box>
                        <Typography sx={{ fontSize: "0.85rem", opacity: 0.8 }}>{a.time}</Typography>
                      </Box>
                    ))}
                  </CardContent>
                </Card>
              </Grid> 

              {/* System Status */}
              <Grid item xs={12} md={4}>
                <Card sx={{ borderRadius: 3, boxShadow: 3 }}>
                  <CardContent>
                    <Typography sx={{ fontSize: "1.2rem", fontWeight: 600, mb: 2, color: "#333" }}>
                      System Status
                    </Typography>
                    {statusData.map((s, i) => (
                      <Typography
                        key={i}
                        sx={{
                          display: "flex",
                          justifyContent: "space-between",
                          alignItems: "center",
                          fontSize: "0.95rem",
                          color: "#444",
                          mb: 1,
                        }}
                      >
                        {s.label}
                        <Box sx={{ display: "flex", alignItems: "center" }}>
                          <Box
                            sx={{
                              height: 10,
                              width: 10,
                              borderRadius: "50%",
                              backgroundColor: s.color,
                              mr: 1,
                            }}
                          />
                          {s.status}
                        </Box>
                      </Typography>
                    ))}
                  </CardContent>
                </Card>
              </Grid>
            </Grid>
          </>
        )}

        {/* 🌸 Tab 2: Doctor’s Console */}
        {tab === 1 && (
          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              minHeight: "80vh",
              pb: 6,
            }}
          >
            {/* Doctor Form */}
            <Card
              sx={{
                borderRadius: 4,
                boxShadow: "0 6px 20px rgba(0,0,0,0.1)",
                p: 4,
                width: "100%",
                maxWidth: "900px",
                backgroundColor: "white",
                mb: 5,
              }}
            >
              <Typography
                sx={{
                  fontSize: "1.8rem",
                  fontWeight: 700,
                  color: "#1e88e5",
                  mb: 1,
                  textAlign: "center",
                }}
              >
                Doctor’s Console 🩺
              </Typography>
              <Typography sx={{ color: "#666", mb: 4, textAlign: "center" }}>
                Add or edit a patient’s health record
              </Typography>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (!healthForm.patientName) return;
                  const newRecord = { ...healthForm, id: Date.now() };
                  setSavedRecords((prev) => [...prev, newRecord]);
                  setHealthForm({
                    patientName: "",
                    age: "",
                    condition: "",
                    bloodPressure: "",
                    sugarLevel: "",
                    medicine: "",
                    diagnosis: "",
                    doctorNotes: "",
                  });
                }}
              >
                <Grid container spacing={3}>
                  <Grid item xs={12} md={6}>
                    <TextField
                      fullWidth
                      label="Patient Name"
                      name="patientName"
                      value={healthForm.patientName}
                      onChange={handleHealthChange}
                      required
                    />
                  </Grid>

                  <Grid item xs={12} md={3}>
                    <TextField
                      fullWidth
                      label="Age"
                      name="age"
                      value={healthForm.age}
                      onChange={handleHealthChange}
                      required
                    />
                  </Grid>

                  <Grid item xs={12} md={3}>
                    <TextField
                      select
                      fullWidth
                      label="Condition"
                      name="condition"
                      value={healthForm.condition}
                      onChange={handleHealthChange}
                      required
                    >
                      <MenuItem value="Normal">Normal</MenuItem>
                      <MenuItem value="Critical">Critical</MenuItem>
                      <MenuItem value="Recovering">Recovering</MenuItem>
                    </TextField>
                  </Grid>

                  <Grid item xs={12} md={6}>
                    <TextField
                      fullWidth
                      label="Blood Pressure"
                      name="bloodPressure"
                      value={healthForm.bloodPressure}
                      onChange={handleHealthChange}
                    />
                  </Grid>

                  <Grid item xs={12} md={6}>
                    <TextField
                      fullWidth
                      label="Sugar Level"
                      name="sugarLevel"
                      value={healthForm.sugarLevel}
                      onChange={handleHealthChange}
                    />
                  </Grid>

                  <Grid item xs={12} md={6}>
                    <TextField
                      fullWidth
                      label="Medicine Prescribed"
                      name="medicine"
                      value={healthForm.medicine}
                      onChange={handleHealthChange}
                    />
                  </Grid>

                  <Grid item xs={12} md={6}>
                    <TextField
                      fullWidth
                      label="Diagnosis"
                      name="diagnosis"
                      value={healthForm.diagnosis}
                      onChange={handleHealthChange}
                    />
                  </Grid>

                  <Grid item xs={12}>
                    <TextField
                      fullWidth
                      multiline
                      rows={3}
                      label="Doctor's Notes"
                      name="doctorNotes"
                      value={healthForm.doctorNotes}
                      onChange={handleHealthChange}
                    />
                  </Grid>
                </Grid>

                <Box sx={{ textAlign: "center" }}>
                  <Button
                    type="submit"
                    variant="contained"
                    sx={{
                      mt: 4,
                      px: 6,
                      py: 1.5,
                      borderRadius: 3,
                      background: "linear-gradient(to right, #42a5f5, #1e88e5)",
                      textTransform: "none",
                      fontWeight: 600,
                      "&:hover": {
                        background: "linear-gradient(to right, #1e88e5, #1565c0)",
                      },
                    }}
                  >
                    Save Health Card
                  </Button>
                </Box>
              </form>
            </Card>

            {/* Display Saved Cards */}
            {savedRecords.length > 0 && (
              <Box sx={{ width: "100%", maxWidth: "900px" }}>
                <Typography
                  sx={{
                    fontSize: "1.4rem",
                    fontWeight: 600,
                    color: "#1565c0",
                    mb: 2,
                  }}
                >
                  Saved Patient Health Cards
                </Typography>

                <Grid container spacing={3}>
                  {savedRecords.map((record) => (
                    <Grid item xs={12} md={6} key={record.id}>
                      <Card
                        sx={{
                          borderRadius: 3,
                          boxShadow: 3,
                          p: 2,
                          backgroundColor: "#f9f9f9",
                        }}
                      >
                        <Typography variant="h6" color="primary" fontWeight={600}>
                          {record.patientName} ({record.age})
                        </Typography>
                        <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                          Condition: <strong>{record.condition}</strong>
                        </Typography>
                        <Typography variant="body2">BP: {record.bloodPressure}</Typography>
                        <Typography variant="body2">Sugar: {record.sugarLevel}</Typography>
                        <Typography variant="body2">Medicine: {record.medicine}</Typography>
                        <Typography variant="body2">Diagnosis: {record.diagnosis}</Typography>
                        <Typography
                          variant="body2"
                          sx={{ mt: 1, fontStyle: "italic", color: "#555" }}
                        >
                          Notes: {record.doctorNotes || "—"}
                        </Typography>
                      </Card>
                    </Grid>
                  ))}
                </Grid>
              </Box>
            )}
          </Box>
        )}
      </Box>
    </Box>
  );
};

export default AdminDashboard;

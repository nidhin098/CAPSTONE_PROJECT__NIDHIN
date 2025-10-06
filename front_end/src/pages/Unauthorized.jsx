// src/pages/Unauthorized.jsx
import React from 'react';
import { Box, Typography, Button } from '@mui/material';
import { useNavigate } from 'react-router-dom';

const Unauthorized = () => {
  const navigate = useNavigate();

  return (
    <Box
      sx={{
        textAlign: 'center',
        mt: 10,
        p: 4,
        borderRadius: 2,
        boxShadow: 3,
        maxWidth: 500,
        mx: 'auto',
        backgroundColor: '#fff5f7' // 🌸 light pink background for consistency
      }}
    >
      <Typography variant="h4" color="error" gutterBottom>
        Access Denied
      </Typography>
      <Typography variant="body1" sx={{ mb: 3 }}>
        You do not have permission to view this page.
      </Typography>
      <Button
        variant="contained"
        color="primary"
        onClick={() => navigate('/login')}
      >
        Go to Login
      </Button>
    </Box>
  );
};

export default Unauthorized;
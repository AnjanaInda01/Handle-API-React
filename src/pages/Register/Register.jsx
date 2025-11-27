import React, { useState } from "react";
import {
  Box,
  Card,
  Typography,
  TextField,
  Button,
  InputAdornment,
  IconButton,
} from "@mui/material";

import {
  AccountCircle,
  Email,
  Lock,
  Visibility,
  VisibilityOff,
} from "@mui/icons-material";

export default function Register() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  return (
    <Box
      sx={{
        width: "100%",
        height: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: "#f1f1f1",
        padding: "20px",
      }}
    >
      <Card
        sx={{
          width: "380px",
          padding: "35px 30px",
          display: "flex",
          flexDirection: "column",
          gap: "25px",
          borderRadius: "18px",
          background: "#ffffff",
          boxShadow: "0px 10px 30px rgba(0,0,0,0.15)",
        }}
      >
        <Typography
          sx={{
            textAlign: "center",
            fontSize: "28px",
            fontWeight: "600",
          }}
        >
          Register
        </Typography>

        {/* Name */}
        <TextField
          fullWidth
          label="Enter name"
          variant="outlined"
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <AccountCircle />
              </InputAdornment>
            ),
          }}
        />

        {/* Email */}
        <TextField
          fullWidth
          label="Enter email"
          variant="outlined"
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <Email />
              </InputAdornment>
            ),
          }}
        />

        {/* Password */}
        <TextField
          fullWidth
          label="Enter password"
          variant="outlined"
          type={showPassword ? "text" : "password"}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <Lock />
              </InputAdornment>
            ),
            endAdornment: (
              <InputAdornment position="end">
                <IconButton
                  onClick={() => setShowPassword(!showPassword)}
                  edge="end"
                >
                  {showPassword ? <VisibilityOff /> : <Visibility />}
                </IconButton>
              </InputAdornment>
            ),
          }}
        />

        {/* Confirm Password */}
        <TextField
          fullWidth
          label="Confirm password"
          variant="outlined"
          type={showConfirmPassword ? "text" : "password"}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <Lock />
              </InputAdornment>
            ),
            endAdornment: (
              <InputAdornment position="end">
                <IconButton
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  edge="end"
                >
                  {showConfirmPassword ? <VisibilityOff /> : <Visibility />}
                </IconButton>
              </InputAdornment>
            ),
          }}
        />

        {/* Register Button */}
        <Button
          variant="contained"
          sx={{
            marginTop: "10px",
            padding: "10px 0",
            borderRadius: "10px",
            fontSize: "16px",
            fontWeight: "bold",
            textTransform: "none",
          }}
        >
          Register
        </Button>
      </Card>
    </Box>
  );
}

import {
  Card,
  TextField,
  Typography,
  Button,
  Box,
  IconButton,
  InputAdornment,
} from "@mui/material";
import {
  AccountCircle,
  Lock,
  Visibility,
  VisibilityOff,
} from "@mui/icons-material";
import "./style.css";
import { useState } from "react";

export default function Login() {
  const [showPassword, setShowPassword] = useState(false);
  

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
          width: "360px",
          padding: "35px 30px",
          display: "flex",
          flexDirection: "column",
          gap: "25px",
          borderRadius: "18px",
          background: "#ffffff", // white login box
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
          Login
        </Typography>

        <TextField
          fullWidth
          label="Enter username"
          variant="outlined"
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <AccountCircle />
              </InputAdornment>
            ),
          }}
        />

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
        <div style={{display:'flex',justifyContent:'space-between'}}>
          <Button
            variant="outlined"
            sx={{
              marginTop: "10px",
              padding: "10px 0",
              borderRadius: "10px",
              fontSize: "16px",
              fontWeight: "bold",
              textTransform: "none",
              width:'100px'
            }}

          >
            Register
          </Button>
          <Button
            variant="contained"
            sx={{
              marginTop: "10px",
              padding: "10px 0",
              borderRadius: "10px",
              fontSize: "16px",
              fontWeight: "bold",
              textTransform: "none",
              width:'100px'
            }}
          >
            Login
          </Button>
        </div>
      </Card>
    </Box>
  );
}

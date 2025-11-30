import { useState } from "react";
import {
  Box,
  Button,
  Paper,
  Typography,
  TextField,
  ToggleButtonGroup,
  ToggleButton,
} from "@mui/material";
import axios from "../api";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const navigate = useNavigate();

  const [role, setRole] = useState("");         // "user" or "admin"
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async () => {
    try {
      const res = await axios.post("/login", {
        email,
        password,
        role,
      });

      localStorage.setItem("userId", res.data.userId);
localStorage.setItem("role", res.data.role);
localStorage.setItem("token", res.data.token);

      if (role === "user") navigate("/user");
      else navigate("/admin");
    } catch (err) {
      alert("Invalid login");
    }
  };

  return (
    <Box
      sx={{
        height: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: "#f2f4f7",
      }}
    >
      <Paper sx={{ width: 400, padding: 4 }}>
        <Typography variant="h5" mb={2} textAlign="center">
          Login
        </Typography>

        {/* ROLE SELECTION */}
        <Typography mb={1}>Select Role:</Typography>
        <ToggleButtonGroup
          color="primary"
          exclusive
          fullWidth
          value={role}
          onChange={(e, val) => setRole(val)}
          sx={{ mb: 3 }}
        >
          <ToggleButton value="user">User</ToggleButton>
          <ToggleButton value="admin">Admin</ToggleButton>
        </ToggleButtonGroup>

        {/* Show login form only when role selected */}
        {role !== "" && (
          <>
            <TextField
              fullWidth
              label="Email"
              sx={{ mb: 2 }}
              onChange={(e) => setEmail(e.target.value)}
            />

            <TextField
              fullWidth
              label="Password"
              type="password"
              sx={{ mb: 3 }}
              onChange={(e) => setPassword(e.target.value)}
            />

            <Button
              fullWidth
              variant="contained"
              color="primary"
              onClick={handleLogin}
              sx={{ mb: 2 }}
            >
              Login as {role.toUpperCase()}
            </Button>

            {/* Only USERS can register */}
            {role === "user" && (
              <Button
                fullWidth
                variant="outlined"
                onClick={() => navigate("/register")}
              >
                Create New User Account
              </Button>
            )}
          </>
        )}
      </Paper>
    </Box>
  );
}

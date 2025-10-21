import {
  Box,
  Paper,
  Typography,
  TextField,
  Button,
  Alert,
  CircularProgress,
} from "@mui/material";
import axios from "axios";
import { useState } from "react";
import { Link } from "react-router";

const Register = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  function updateFormData(e) {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  }
  async function handleSubmit(e) {
    e.preventDefault();
    setMessage("");
    setError("");
    setLoading(true);
    if (formData.password !== formData.confirmPassword)
      return setError("passwords don't match");
    try {
      const res = await axios.post("http://localhost:5000/api/auth/register", {
        name: formData.name,
        email: formData.email,
        password: formData.password,
      });
      setMessage(res.data.message || "register successful");
    } catch (err) {
      setError(err.response?.data?.message || "register failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <Box
      sx={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        minHeight: "100vh",
        bgcolor: "whitesmoke",
      }}
    >
      <Paper
        elevation={3}
        sx={{
          width: 400,
          padding: 3,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          gap: 2,
        }}
      >
        <Typography variant="h4" color="initial">
          Create account
        </Typography>

        {message && <Alert sx={{ width: 1 }}>{message}</Alert>}
        {error && (
          <Alert severity="error" sx={{ width: 1 }}>
            {error}
          </Alert>
        )}

        <Box
          onSubmit={handleSubmit}
          component="form"
          sx={{ display: "flex", flexDirection: "column", gap: 2, width: 1 }}
        >
          <TextField
            id="name"
            name="name"
            label="Name"
            value={formData.name}
            onChange={updateFormData}
            required
            autoComplete="off"
          />
          <TextField
            id="email"
            name="email"
            label="Email"
            type="email"
            value={formData.email}
            onChange={updateFormData}
            required
            autoComplete="off"
          />
          <TextField
            id="password"
            name="password"
            label="Password"
            value={formData.password}
            type="password"
            onChange={updateFormData}
            required
          />
          <TextField
            id="confirmPassword"
            name="confirmPassword"
            label="Confirm Password"
            type="password"
            value={formData.confirmPassword}
            onChange={updateFormData}
            required
          />
          <Button
            type="submit"
            variant="contained"
            color="primary"
            disabled={loading}
          >
            {loading ? (
              <CircularProgress size={24} color="white" />
            ) : (
              "Register"
            )}
          </Button>
        </Box>
        <Typography variant="body2" color="initial">
          Already have an account? <Link to="/login">Login</Link>
        </Typography>
      </Paper>
    </Box>
  );
};

export default Register;

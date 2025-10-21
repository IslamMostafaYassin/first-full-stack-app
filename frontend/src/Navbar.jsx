import { Box } from "@mui/material";
import AppBar from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import { useNavigate } from "react-router";
import EventNoteOutlinedIcon from "@mui/icons-material/EventNoteOutlined";
const Navbar = () => {
  const navigate = useNavigate();
  return (
    <AppBar position="fixed" color="primary">
      <Toolbar sx={{ display: "flex", justifyContent: "space-between" }}>
        <Box
          onClick={() => navigate("/")}
          sx={{
            display: "flex",
            alignItems: "center",
            cursor: "pointer",
          }}
        >
          <EventNoteOutlinedIcon />
          <Typography variant="h5" sx={{ fontFamily: "BBH Sans Bogle" }}>
            My Notes
          </Typography>
        </Box>

        <Box sx={{ display: "flex", gap: 3 }}>
          <Typography
            onClick={() => navigate("/login")}
            variant="body1"
            sx={{
              ":hover": { cursor: "pointer", textDecorationLine: "underline" },
            }}
          >
            Login
          </Typography>
          <Typography
            onClick={() => navigate("/register")}
            variant="body1"
            sx={{
              ":hover": { cursor: "pointer", textDecorationLine: "underline" },
            }}
          >
            Register
          </Typography>
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default Navbar;

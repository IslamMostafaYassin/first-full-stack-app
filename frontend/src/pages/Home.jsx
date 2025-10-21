import { Box, Typography } from "@mui/material";
import React from "react";
import { Link } from "react-router";

const Home = () => {
  return (
    <Box
      sx={{
        height: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Typography variant="h3" color="initial">
        Welcome to the home page!
      </Typography>
    </Box>
  );
};

export default Home;

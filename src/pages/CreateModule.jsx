import { useState } from "react";
import { Box, TextField, Button, Paper, Typography, Grid } from "@mui/material";
import { useNavigate } from "react-router-dom";
import { useThemeContext } from "../context/ThemeContext";

const CreateModule = () => {
  const API_URL = import.meta.env.VITE_API_URL;
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    path: "",
    component: "",
    icon: "",
    description: "",
    sortOrder: "",
  });

  const { darkMode, cardColor, textColor, borderColor, secondaryText } =
    useThemeContext();

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async () => {
    try {
      const res = await fetch(`${API_URL}/modules`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...form,
          sortOrder: Number(form.sortOrder) || 0,
          isActive: "true",
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || "Failed to create module");
      }

      alert("Module Created Successfully!");

      // Reset form
      setForm({
        name: "",
        path: "",
        component: "",
        icon: "",
        description: "",
        sortOrder: "",
      });
    } catch (error) {
      alert(error.message);
    }
  };

  const textFieldSx = {
    "& .MuiOutlinedInput-root": {
      backgroundColor: cardColor,
      color: textColor,
      "& fieldset": {
        borderColor,
      },
      "&:hover fieldset": {
        borderColor: textColor,
      },
      "&.Mui-focused fieldset": {
        borderColor: "#1976d2",
        borderWidth: 2,
      },
    },
    "& .MuiInputLabel-root": {
      color: secondaryText,
    },
    "& .MuiInputLabel-root.Mui-focused": {
      color: "#1976d2",
    },
    "& .MuiFormHelperText-root": {
      color: secondaryText,
    },
    "& .MuiInputBase-input": {
      color: textColor,
    },
    "& textarea": {
      color: textColor,
    },
  };

  return (
    <Box sx={{ p: 3 }}>
      <Paper
        elevation={3}
        sx={{
          p: 4,
          width: "100%",
          mx: "auto",
          bgcolor: cardColor,
          color: textColor,
          borderRadius: 3,
          border: `1px solid ${textColor}`,
        }}
      >
        <Typography
          variant="h5"
          mb={3}
          textAlign="center"
          fontWeight="bold"
          color={textColor}
        >
          Create Module
        </Typography>

        <Grid container spacing={3}>
          {/* Row 1 */}
          <Grid size={{ xs: 12, md: 4 }}>
            <TextField
              fullWidth
              label="Module Name"
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="Categories"
              sx={textFieldSx}
            />
          </Grid>

          <Grid size={{ xs: 12, md: 4 }}>
            <TextField
              fullWidth
              label="Route Path"
              name="path"
              value={form.path}
              onChange={handleChange}
              placeholder="/categories"
              sx={textFieldSx}
            />
          </Grid>

          <Grid size={{ xs: 12, md: 4 }}>
            <TextField
              fullWidth
              label="Component File Name"
              name="component"
              value={form.component}
              onChange={handleChange}
              placeholder="CategoriesPage"
              helperText="React component name used in App.jsx"
              sx={textFieldSx}
            />
          </Grid>

          {/* Row 2 */}
          <Grid size={{ xs: 12, md: 4 }}>
            <TextField
              fullWidth
              label="Icon"
              name="icon"
              value={form.icon}
              onChange={handleChange}
              placeholder="AppsIcon"
              sx={textFieldSx}
            />
          </Grid>

          <Grid size={{ xs: 12, md: 4 }}>
            <TextField
              fullWidth
              label="Sort Order"
              name="sortOrder"
              type="number"
              value={form.sortOrder}
              onChange={handleChange}
              sx={textFieldSx}
            />
          </Grid>

          <Grid size={{ xs: 12, md: 4 }}>
            <TextField
              fullWidth
              label="Description"
              name="description"
              value={form.description}
              onChange={handleChange}
              multiline
              rows={1}
              placeholder="Enter module description"
              sx={textFieldSx}
            />
          </Grid>

          {/* Action Buttons Row */}
          <Grid size={{ xs: 12 }}>
            <Box
              sx={{
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                gap: 2,
                mt: 2,
                flexWrap: "wrap", // stacks on mobile if needed
              }}
            >
              {/* Create Module Button */}
              <Button
                variant="contained"
                size="large"
                onClick={handleSubmit}
                sx={{
                  minWidth: 180,
                  py: 1.2,
                  px: 3,
                  fontWeight: "bold",
                  fontSize: "0.95rem",
                  borderRadius: 2,
                  border: `0.1px solid #fff`,
                  bgcolor: darkMode ? "#0d1b31" : "#1976d2",
                  // "&:hover": {
                  //   bgcolor: darkMode ? "#16243f" : "#1565c0",
                  // },
                }}
              >
                Create Module
              </Button>

              {/* Show Modules Button */}
              <Button
                variant="outlined"
                size="large"
                onClick={() => navigate("/test-modules")}
                sx={{
                  minWidth: 180,
                  py: 1.2,
                  px: 3,
                  fontWeight: "bold",
                  fontSize: "0.95rem",
                  borderRadius: 2,
                  textTransform: "none",
                  color: darkMode ? "#1e293b" : "#1976d2",
                  bgcolor: darkMode ? "#ffff" : "#fff",
                  borderColor: darkMode ? "#1e293b" : "#1976d2",
                  // "&:hover": {
                  //   // borderColor: textColor,
                  //   backgroundColor: darkMode
                  //     ? "rgba(255,255,255,0.05)"
                  //     : "rgba(25,118,210,0.05)",
                  // },
                }}
              >
                Show Modules
              </Button>
            </Box>
          </Grid>
        </Grid>
      </Paper>
    </Box>
  );
};

export default CreateModule;

import { useEffect, useState } from "react";
import {
  Box,
  Paper,
  Typography,
  CircularProgress,
  Grid,
  Chip,
} from "@mui/material";

const ModulesTest = () => {
  const API_URL = import.meta.env.VITE_API_URL;

  const [modules, setModules] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchModules = async () => {
    try {
      setLoading(true);

      const res = await fetch(`${API_URL}/modules/`);
      const data = await res.json();

      console.log("GET MODULES RESPONSE:", data);

      setModules(data?.data || []);
    } catch (error) {
      console.error("Error fetching modules:", error);
      setModules([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchModules();
  }, []);

  return (
    <Box p={3}>
      <Typography variant="h5" fontWeight="bold" mb={3}>
        Modules List (Backend Test)
      </Typography>

      {loading ? (
        <CircularProgress />
      ) : modules.length === 0 ? (
        <Typography color="error">
          No modules found OR API not working
        </Typography>
      ) : (
        <Grid container spacing={3}>
          {modules.map((mod) => (
            <Grid key={mod._id}>
              <Paper
                sx={{
                  p: 2,
                  width: 220, // Fixed width for all cards
                  height: 160, // Fixed height for all cards
                  borderRadius: 2,
                  boxShadow: 2,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  overflow: "hidden",
                }}
              >
                <Box>
                  <Typography
                    fontWeight="bold"
                    fontSize="1.1rem"
                    noWrap
                    title={mod.name}
                  >
                    {mod.name}
                  </Typography>

                  <Typography
                    variant="body2"
                    color="text.secondary"
                    noWrap
                    title={mod.path}
                  >
                    Path: {mod.path}
                  </Typography>

                  <Typography
                    variant="body2"
                    color="text.secondary"
                    noWrap
                    title={mod.icon}
                  >
                    Icon: {mod.icon || "-"}
                  </Typography>

                  <Typography
                    variant="body2"
                    color="text.secondary"
                    noWrap
                    title={mod.component}
                  >
                    Component: {mod.component || "-"}
                  </Typography>
                </Box>

                <Chip
                  label={mod.isActive ? "Active" : "Inactive"}
                  size="small"
                  color={mod.isActive ? "success" : "default"}
                  sx={{ mt: 2, width: "fit-content" }}
                />
              </Paper>
            </Grid>
          ))}
        </Grid>
      )}
    </Box>
  );
};

export default ModulesTest;

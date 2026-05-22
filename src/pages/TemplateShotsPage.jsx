import { Box, Typography, Grid, Card, CardMedia, Button } from "@mui/material";
import { useLocation, useNavigate } from "react-router-dom";

export default function TemplateShotsPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const TEMP_URL = import.meta.env.VITE_TEMP_URL;

  const template = location.state?.template;

  if (!template) {
    return (
      <Box p={4}>
        <Typography>No template found.</Typography>
      </Box>
    );
  }

  const handleShotClick = (shot) => {
    navigate(
      `/design/new?bg=${encodeURIComponent(
        `${TEMP_URL}${shot}`,
      )}&templateId=${template._id}`,
    );
  };

  return (
    <Box p={4}>
      <Typography variant="h4" fontWeight={700} mb={3}>
        Select Shot
      </Typography>

      <Button variant="outlined" sx={{ mb: 3 }} onClick={() => navigate(-1)}>
        Back
      </Button>

      <Grid container spacing={3}>
        {template.shots.map((shot, index) => (
          <Grid item xs={12} sm={6} md={4} lg={3} key={index}>
            <Card
              onClick={() => handleShotClick(shot)}
              sx={{
                cursor: "pointer",
                borderRadius: 3,
                overflow: "hidden",
                transition: "0.3s",
                "&:hover": {
                  transform: "translateY(-5px)",
                  boxShadow: 6,
                },
              }}
            >
              <CardMedia
                component="img"
                image={`${TEMP_URL}${shot}`}
                alt={`Shot ${index + 1}`}
                sx={{
                  height: 300,
                  objectFit: "cover",
                }}
              />
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}

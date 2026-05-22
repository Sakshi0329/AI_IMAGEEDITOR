import { Box, Typography, Paper, Button, Stack, Chip } from "@mui/material";
// import UserNav from "./UserNav";
import { useThemeContext } from "../context/ThemeContext";

export default function Catalogue() {
  const {
    darkMode,
    bgColor,
    cardColor,
    textColor,
    borderColor,
    secondaryText,
  } = useThemeContext();

  return (
    <>
      {/* <UserNav /> */}

      <Box
        p={4}
        sx={{
          backgroundColor: bgColor,
          minHeight: "100vh",
        }}
      >
        {/* TABS */}
        <Stack direction="row" spacing={2} mb={4}>
          <Chip label="Products" />
          <Chip label="Catalogues" color="primary" />
          <Chip label="Orders" />
        </Stack>

        {/* MAIN CARD */}
        <Paper
          sx={{
            p: 6,
            borderRadius: "28px",
            border: `1px solid ${borderColor}`,
            boxShadow: "none",
            textAlign: "center",
            backgroundColor: cardColor,
            color: textColor,
          }}
        >
          <Typography variant="h4" fontWeight={700} mb={2} color={textColor}>
            Catalogues
          </Typography>

          <Typography sx={{ color: secondaryText }} mb={4}>
            Manage, share and edit your product catalogues.
          </Typography>

          <Button
            sx={{
              bgcolor: "#c6ff00",
              color: "#000",
              borderRadius: "14px",
              px: 4,
              py: 1.5,
              fontWeight: 700,
              mb: 5,
              "&:hover": {
                bgcolor: "#b7eb00",
              },
            }}
          >
            New Catalogue
          </Button>

          {/* EMPTY STATE */}
          <Paper
            sx={{
              p: 5,
              bgcolor: darkMode ? "#1f1f1f" : "#fafafa",
              borderRadius: "20px",
              border: `1px dashed ${borderColor}`,
              boxShadow: "none",
              color: textColor,
            }}
          >
            <Typography variant="h6" fontWeight={700} mb={1}>
              No catalogues yet
            </Typography>

            <Typography sx={{ color: secondaryText }} mb={4}>
              Create your first catalogue to start showcasing your products.
            </Typography>

            <Button
              variant="outlined"
              sx={{
                borderRadius: "14px",
                px: 4,
                py: 1.5,
                fontWeight: 700,
                color: textColor,
                borderColor: borderColor,
              }}
            >
              Create Your First Catalogue
            </Button>
          </Paper>
        </Paper>
      </Box>
    </>
  );
}

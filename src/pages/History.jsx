import {
  Box,
  Typography,
  Grid,
  Paper,
  Button,
  Stack,
  Chip,
} from "@mui/material";
import UserNav from "./UserNav";
import { useThemeContext } from "../context/ThemeContext";
export default function History() {
  const historyItems = [1, 2, 3, 4, 5, 6];

  const { darkMode, cardColor, textColor, borderColor, secondaryText } =
    useThemeContext();

  return (
    <>
      <UserNav />

      <Box
        p={4}
        sx={{
          bgcolor: darkMode ? "#0f1117" : "#fff",
          minHeight: "100vh",
        }}
      >
        {/* TOP */}
        <Stack direction="row" spacing={2} mb={4}>
          <Chip
            label="Uploaded Images"
            sx={{
              bgcolor: cardColor,
              color: textColor,
              border: `1px solid ${borderColor}`,
            }}
          />
          <Chip
            label="Reel Videos"
            sx={{
              bgcolor: cardColor,
              color: textColor,
              border: `1px solid ${borderColor}`,
            }}
          />
          <Chip
            label="Themes"
            sx={{
              bgcolor: cardColor,
              color: textColor,
              border: `1px solid ${borderColor}`,
            }}
          />
        </Stack>

        <Typography variant="h4" fontWeight={700} mb={1} color={textColor}>
          History
        </Typography>

        <Typography color={secondaryText} mb={4}>
          All Categories
        </Typography>

        {/* GRID */}
        <Grid container spacing={3}>
          {historyItems.map((item) => (
            <Grid size={{ xs: 12, sm: 6, md: 4 }} key={item}>
              <Paper
                sx={{
                  p: 2,
                  borderRadius: "24px",
                  border: `1px solid ${borderColor}`,
                  boxShadow: "none",
                  bgcolor: cardColor,
                  color: textColor,
                }}
              >
                <Box
                  sx={{
                    height: 220,
                    bgcolor: darkMode ? "#141821" : "#f5f5f5",
                    borderRadius: "18px",
                    mb: 2,
                  }}
                />

                <Typography fontSize={12} color={secondaryText} mb={1}>
                  9c209064-3a23...
                </Typography>

                <Typography fontWeight={700} mb={1} color={textColor}>
                  Burgundy Editorial Landscape Print
                </Typography>

                <Typography fontSize={13} color={secondaryText} mb={2}>
                  NECKLACE
                </Typography>

                <Stack direction="row" spacing={1}>
                  <Button
                    fullWidth
                    sx={{
                      bgcolor: "#c6ff00",
                      color: "#000",
                      borderRadius: "14px",
                      fontWeight: 700,
                      "&:hover": {
                        bgcolor: "#b7eb00",
                      },
                    }}
                  >
                    Generate
                  </Button>

                  <Button
                    fullWidth
                    variant="outlined"
                    sx={{
                      borderRadius: "14px",
                      fontWeight: 700,
                      color: textColor,
                      borderColor: borderColor,
                    }}
                  >
                    Details
                  </Button>
                </Stack>
              </Paper>
            </Grid>
          ))}
        </Grid>
      </Box>
    </>
  );
}

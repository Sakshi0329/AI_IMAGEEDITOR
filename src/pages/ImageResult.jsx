import {
  Box,
  Typography,
  Chip,
  Grid,
  Card,
  CardMedia,
  Button,
  Stack,
  Paper,
  IconButton,
} from "@mui/material";
import CheckIcon from "@mui/icons-material/Check";
import MoreVertIcon from "@mui/icons-material/MoreVert";
import { useLocation, useNavigate } from "react-router-dom";
import { useThemeContext } from "../context/ThemeContext";
import { useEffect, useState } from "react";
import axios from "axios";

export default function ImageResults() {
  const API_URL = import.meta.env.VITE_API_URL;
  const TEMP_URL = import.meta.env.VITE_TEMP_URL;

  const location = useLocation();
  const navigate = useNavigate();

  // const { bgColor, cardColor, textColor, secondaryText } = useThemeContext();

  const token = localStorage.getItem("token");

  const [categories, setCategories] = useState([]);
  const [templatesByCategory, setTemplatesByCategory] = useState({});
  const [loading, setLoading] = useState(true);

  const [subcategories, setSubcategories] = useState([]);
  const [selectedSubcategory, setSelectedSubcategory] = useState("");

  const {
    darkMode,
    bgColor,
    cardColor,
    textColor,
    borderColor,
    secondaryText,
  } = useThemeContext();
  const {
    templates = [],
    category = "Jewellery",
    uploadedImages = [],
  } = location.state || {};

  // ----------------------------
  // FETCH SUBCATEGORIES
  // ----------------------------
  useEffect(() => {
    const fetchSubcategories = async () => {
      try {
        const res = await axios.get(`${API_URL}/subcategories`, {
          headers: { Authorization: `Bearer ${token}` },
        });

        setSubcategories(res.data || []);

        if (res.data?.length) {
          setSelectedSubcategory(res.data[0]._id);
        }
      } catch (err) {
        console.error(err);
      }
    };

    fetchSubcategories();
  }, []);

  // ----------------------------
  // FETCH TEMPLATES (FIXED - NO Promise.all STRESS)
  // ----------------------------
  useEffect(() => {
    const fetchTemplates = async () => {
      try {
        setLoading(true);

        const res = await axios.get(
          `${API_URL}/templates/by-category/${category}`,
          {
            headers: { Authorization: `Bearer ${token}` },
          },
        );

        setTemplatesByCategory({ [category]: res.data || [] });
        setLoading(false);
      } catch (err) {
        console.error(err);
        setLoading(false);
      }
    };

    if (token) fetchTemplates();
  }, [category, token]);
  // ----------------------------
  // FILTERED TEMPLATES
  // ----------------------------
  const displayTemplates = (templatesByCategory[category] || []).filter(
    (item) =>
      selectedSubcategory ? item.subcategoryId === selectedSubcategory : true,
  );
  // console.log("Templates:", templatesByCategory);
  // console.log("Display:", displayTemplates);
  // ----------------------------
  // UI
  // ----------------------------
  return (
    <Box sx={{ minHeight: "100vh", bgcolor: bgColor, color: textColor, p: 3 }}>
      <Box sx={{ display: "flex", gap: 3 }}>
        {/* LEFT PANEL */}
        <Box sx={{ width: 340, flexShrink: 0 }}>
          {/* IMAGE PREVIEW */}
          <Box sx={{ display: "flex", gap: 2, mb: 3 }}>
            <Box
              sx={{
                width: 220,
                height: 220,
                borderRadius: 3,
                overflow: "hidden",
                bgcolor: cardColor,
                border: "1px solid #333",
                position: "relative",
              }}
            >
              {uploadedImages[0] && (
                <Box
                  component="img"
                  src={uploadedImages[0]}
                  alt="Main"
                  sx={{ width: "100%", height: "100%", objectFit: "cover" }}
                />
              )}

              <Chip
                label="MAIN"
                size="small"
                sx={{
                  position: "absolute",
                  top: 10,
                  left: 10,
                  bgcolor: "#4c8bf5",
                  color: "white",
                  fontWeight: 700,
                }}
              />
            </Box>

            <Stack spacing={1}>
              {[1, 2, 3].map((i) => (
                <Box
                  key={i}
                  sx={{
                    width: 65,
                    height: 65,
                    border: "2px dashed #444",
                    borderRadius: 2,
                    overflow: "hidden",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: secondaryText,
                  }}
                >
                  {uploadedImages[i] ? (
                    <Box
                      component="img"
                      src={uploadedImages[i]}
                      alt={`shot-${i}`}
                      sx={{ width: "100%", height: "100%", objectFit: "cover" }}
                    />
                  ) : (
                    "+"
                  )}
                </Box>
              ))}
            </Stack>
          </Box>

          {/* CATEGORY */}
          <Paper sx={{ bgcolor: cardColor, borderRadius: 4, p: 3 }}>
            <Typography fontWeight={700} mb={2}>
              CATEGORIES
            </Typography>

            <Button
              fullWidth
              endIcon={<CheckIcon />}
              sx={{
                justifyContent: "space-between",
                bgcolor: "rgba(198,255,0,0.15)",
                color: "#c6ff00",
                border: "1px solid #c6ff00",
                borderRadius: 3,
                mb: 1,
                py: 1.5,
                textTransform: "none",
              }}
            >
              {category}
            </Button>
          </Paper>
        </Box>

        {/* RIGHT PANEL */}
        <Box sx={{ flex: 1 }}>
          <Typography variant="h5" fontWeight={700} mb={2}>
            Select Product Type
          </Typography>

          {/* SUBCATEGORIES */}
          <Box
            sx={{
              display: "flex",
              flexWrap: "wrap",
              gap: 1,
              mb: 4,
            }}
          >
            {subcategories.map((item) => (
              <Chip
                key={item.id}
                label={item.name}
                onClick={() => setSelectedSubcategory(item._id)}
                icon={item.slug === selectedSubcategory ? <CheckIcon /> : null}
                sx={{
                  bgcolor:
                    item.slug === selectedSubcategory
                      ? "rgba(198,255,0,0.15)"
                      : cardColor,
                  color:
                    item.slug === selectedSubcategory ? "#c6ff00" : textColor,
                  border:
                    item.slug === selectedSubcategory
                      ? "1px solid #c6ff00"
                      : "1px solid #333",
                  fontWeight: 700,
                }}
              />
            ))}
          </Box>
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              mb: 2,
            }}
          >
            <Typography variant="h5" fontWeight={700}>
              Choose Theme
            </Typography>
            <Button
              variant="outlined"
              onClick={() => navigate(-1)}
              sx={{
                minWidth: "auto",
                px: 2,
                height: 40,
                bgcolor: darkMode ? "#1e293b" : "#1976d2",
                borderRadius: 1,
                color: "#fff",
                border: `0.1px solid ${textColor}`,
                "&:hover": {
                  borderColor: "#ff4d4f",
                  backgroundColor: "rgba(255, 77, 79, 0.1)",
                },
              }}
            >
              ← Back
            </Button>
          </Box>
          {/* TEMPLATES */}
          <Grid container spacing={2}>
            {displayTemplates.map((template) => (
              <Box key={template._id}>
                <Card
                  onClick={() =>
                    navigate(
                      `/design/new?bg=${encodeURIComponent(
                        `${TEMP_URL}/uploads/${category.slug}/${selectedSubcategoryName}/${template.fileName}`,
                      )}&templateId=${template._id}`,
                    )
                  }
                  sx={{
                    width: 250,
                    height: 220,
                    borderRadius: 3,
                    overflow: "hidden",
                    position: "relative",
                    cursor: "pointer",
                    transition: "0.3s",
                    "&:hover": {
                      transform: "translateY(-5px)",
                      boxShadow: 6,
                    },
                  }}
                >
                  {/* MENU BUTTON */}
                  {/* <IconButton
                    onClick={(e) => openMenu(e, template)}
                    sx={{
                      position: "absolute",
                      top: 5,
                      right: 5,
                      zIndex: 2,
                      backgroundColor: "rgba(0,0,0,0.4)",
                      color: "#fff",
                    }}
                  >
                    <MoreVertIcon />
                  </IconButton> */}

                  {/* TEMPLATE IMAGE */}
                  <CardMedia
                    component="img"
                    image={
                      template.imageUrl
                        ? `${TEMP_URL}${template.imageUrl}`
                        : `${TEMP_URL}/uploads/${template.categorySlug}/${template.subcategoryName}/${template.fileName}`
                    }
                    alt={
                      template.name ||
                      template.selectedSubcategory ||
                      "Template"
                    }
                    sx={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                    }}
                    onError={(e) => {
                      console.log("Image failed to load:", template);
                      e.target.src = "/no-image.png"; // optional fallback image
                    }}
                  />
                </Card>
              </Box>
            ))}
          </Grid>
        </Box>
      </Box>
    </Box>
  );
}

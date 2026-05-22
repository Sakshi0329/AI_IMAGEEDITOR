import {
  Box,
  Button,
  Container,
  Tab,
  Tabs,
  Typography,
  Paper,
} from "@mui/material";
import CloudUploadRoundedIcon from "@mui/icons-material/CloudUploadRounded";
import AutoAwesomeIcon from "@mui/icons-material/AutoAwesome";
import VideocamOutlinedIcon from "@mui/icons-material/VideocamOutlined";
import ColorLensOutlinedIcon from "@mui/icons-material/ColorLensOutlined";
import AddIcon from "@mui/icons-material/Add";

import { useNavigate } from "react-router-dom";
import { useEffect, useRef, useState } from "react";
import axios from "axios";
import { useThemeContext } from "../context/ThemeContext";

const API = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

export default function UserDashboard() {
  const navigate = useNavigate();
  const fileInputRef = useRef(null);

  const [tab, setTab] = useState(0);
  const [selectedFiles, setSelectedFiles] = useState([]);
  const [previewUrls, setPreviewUrls] = useState([]);
  const [loading, setLoading] = useState(false);
  const [activeSlot, setActiveSlot] = useState(0);
  const { bgColor, cardColor, textColor, secondaryText } = useThemeContext();

  useEffect(() => {
    const token = localStorage.getItem("token");
    const role = localStorage.getItem("role");

    if (!token) {
      navigate("/login");
      return;
    }

    if (role === "ADMIN") {
      navigate("/admin");
    }
  }, [navigate]);

  // Cleanup preview URLs
  useEffect(() => {
    return () => {
      previewUrls.forEach((url) => URL.revokeObjectURL(url));
    };
  }, [previewUrls]);

  // Select files
  // Select files (up to 4 images)
  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const updatedFiles = [...selectedFiles];
    const updatedPreviews = [...previewUrls];

    // Remove old preview URL if replacing
    if (updatedPreviews[activeSlot]) {
      URL.revokeObjectURL(updatedPreviews[activeSlot]);
    }

    updatedFiles[activeSlot] = file;
    updatedPreviews[activeSlot] = URL.createObjectURL(file);

    setSelectedFiles(updatedFiles);
    setPreviewUrls(updatedPreviews);

    // Reset input so same file can be selected again
    e.target.value = "";
  };
  // Upload area click
  const handleUploadClick = (slotIndex = 0) => {
    setActiveSlot(slotIndex);
    fileInputRef.current?.click();
  };
  // Generate
  // Replace your existing handleGenerate() function with this:

  const handleGenerate = async () => {
    if (!selectedFiles.length || !selectedFiles[0]) {
      alert("Please upload at least one image.");
      return;
    }

    try {
      setLoading(true);

      const formData = new FormData();

      // Only append non-empty files
      selectedFiles.forEach((file) => {
        if (file) {
          formData.append("images", file);
        }
      });

      const token = localStorage.getItem("token");

      const res = await axios.post(
        `${API}/airoutes/detect-subcategory`,
        formData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      // console.log("AI Response:", res.data);

      // Always navigate to result page
      navigate("/image-results", {
        state: {
          subcategory: res.data.subcategory,
          category: res.data.category || "Jewellery",
          templates: res.data.templates,
          uploadedImages: previewUrls,
        },
      });
    } catch (error) {
      console.error("Generation error:", error);

      // Even if API returns "No matching templates found",
      // still open results page with uploaded image.
      navigate("/image-results", {
        state: {
          subcategory: "Jewellery",
          category: "Jewellery",
          templates: [],
          uploadedImages: previewUrls,
          selectedFiles,
        },
      });
    } finally {
      setLoading(false);
    }
  };
  return (
    <Box
      sx={{
        minHeight: "100vh",
        bgcolor: bgColor,
        color: textColor,
      }}
    >
      <Container maxWidth="lg" sx={{ py: 5 }}>
        {/* Tabs */}
        <Paper
          sx={{
            bgcolor: cardColor,
            border: "1px solid #e0e0e0",
            borderRadius: "14px",
            px: 1,
            py: 0.5,
            mb: 3,
            boxShadow: "none",
          }}
        >
          <Tabs
            value={tab}
            onChange={(e, newValue) => setTab(newValue)}
            TabIndicatorProps={{
              style: {
                backgroundColor: "#c6ff00",
                height: 2,
              },
            }}
          >
            <Tab
              icon={<AutoAwesomeIcon />}
              iconPosition="start"
              label="Image Generation"
              sx={{ textTransform: "none", fontWeight: 700 }}
            />

            <Tab
              icon={<VideocamOutlinedIcon />}
              iconPosition="start"
              label="Video Generation"
              sx={{ textTransform: "none" }}
            />

            <Tab
              icon={<ColorLensOutlinedIcon />}
              iconPosition="start"
              label="Theme Generation"
              sx={{ textTransform: "none" }}
            />
          </Tabs>
        </Paper>

        {/* TAB 0 */}
        {tab === 0 && (
          <>
            <Box
              sx={{
                width: "100%",
                border: "1px solid #e0e0e0",
                borderRadius: "24px",
                overflow: "hidden",
                display: "flex",
                bgcolor: cardColor,
              }}
            >
              {/* Left Upload Area */}
              <Box
                sx={{
                  width: "75%",
                  p: 3,
                  borderRight: "1px solid #e0e0e0",
                  minHeight: "430px",
                  height: "430px", // fixed height
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                }}
              >
                <Box
                  onClick={() => handleUploadClick(0)}
                  sx={{
                    width: "100%",
                    height: "100%",
                    border: "2px dashed #d6d6d6",
                    borderRadius: "20px",
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    flexDirection: "column",
                    cursor: "pointer",
                    overflow: "hidden",
                    position: "relative",
                    p: 2,
                    boxSizing: "border-box",
                  }}
                >
                  {previewUrls.length > 0 ? (
                    <Box
                      component="img"
                      src={previewUrls[0]}
                      alt="Preview"
                      sx={{
                        width: "100%",
                        height: "100%",
                        objectFit: "contain", // keeps aspect ratio without stretching
                        borderRadius: 2,
                        display: "block",
                      }}
                    />
                  ) : (
                    <>
                      <Box
                        sx={{
                          width: 80,
                          height: 80,
                          bgcolor: "#c6ff00",
                          borderRadius: "22px",
                          display: "flex",
                          justifyContent: "center",
                          alignItems: "center",
                          mb: 3,
                        }}
                      >
                        <CloudUploadRoundedIcon
                          sx={{
                            color: "#000",
                            fontSize: 40,
                          }}
                        />
                      </Box>

                      <Typography variant="h5" fontWeight={700} gutterBottom>
                        Tap to upload
                      </Typography>

                      <Typography sx={{ color: secondaryText, mb: 2 }}>
                        or drag & drop your image here
                      </Typography>

                      <Typography sx={{ color: secondaryText }}>
                        PNG · JPG · WebP · Max 10MB
                      </Typography>
                    </>
                  )}
                </Box>

                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  multiple
                  hidden
                  onChange={handleFileChange}
                />
              </Box>
              {/* Right Thumbnails */}
              <Box
                sx={{
                  width: "25%",
                  height: "430px",
                  bgcolor: cardColor,
                  display: "flex",
                  flexDirection: "column",
                  borderLeft: "1px solid #e0e0e0",
                }}
              >
                {[1, 2, 3].map((slotIndex) => (
                  <Box
                    key={slotIndex}
                    onClick={() => handleUploadClick(slotIndex)}
                    sx={{
                      flex: 1,
                      borderBottom:
                        slotIndex !== 3 ? "1px solid #e0e0e0" : "none",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: previewUrls[slotIndex]
                        ? "flex-start"
                        : "center",
                      gap: 2,
                      px: 2,
                      cursor: "pointer",
                      bgcolor: cardColor,
                      "&:hover": {
                        bgcolor: bgColor,
                      },
                    }}
                  >
                    {previewUrls[slotIndex] ? (
                      <>
                        {/* Thumbnail */}
                        <Box
                          component="img"
                          src={previewUrls[slotIndex]}
                          alt={`Shot ${slotIndex + 1}`}
                          sx={{
                            width: 70,
                            height: 70,
                            borderRadius: 2,
                            objectFit: "cover",
                            flexShrink: 0,
                          }}
                        />

                        {/* File Details */}
                        <Box>
                          <Typography
                            variant="subtitle2"
                            sx={{
                              fontWeight: 700,
                              color: textColor,
                            }}
                          >
                            Shot {slotIndex + 1}
                          </Typography>

                          <Typography
                            variant="body2"
                            sx={{
                              color: secondaryText,
                              maxWidth: 120,
                              whiteSpace: "nowrap",
                              overflow: "hidden",
                              textOverflow: "ellipsis",
                            }}
                          >
                            {selectedFiles[slotIndex]?.name}
                          </Typography>

                          <Typography
                            variant="caption"
                            sx={{ color: secondaryText }}
                          >
                            {selectedFiles[slotIndex]
                              ? `${(selectedFiles[slotIndex].size / 1024).toFixed(2)} KB`
                              : ""}
                          </Typography>
                        </Box>
                      </>
                    ) : (
                      /* Empty State */
                      <Box
                        sx={{
                          display: "flex",
                          flexDirection: "column",
                          alignItems: "center",
                          justifyContent: "center",
                          color: secondaryText,
                        }}
                      >
                        <Box
                          sx={{
                            width: 42,
                            height: 42,
                            border: "2px dashed #888",
                            borderRadius: "50%",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            mb: 1,
                            fontSize: 24,
                            fontWeight: 300,
                          }}
                        >
                          +
                        </Box>

                        <Typography variant="body2" fontWeight={500}>
                          Add Shot {slotIndex + 1}
                        </Typography>
                      </Box>
                    )}
                  </Box>
                ))}
              </Box>
            </Box>

            {/* Generate Button */}
            <Box
              sx={{
                display: "flex",
                justifyContent: "center",
                mt: 4,
              }}
            >
              <Button
                variant="contained"
                startIcon={<AddIcon />}
                onClick={handleGenerate}
                disabled={loading}
                sx={{
                  bgcolor: "#c6ff00",
                  color: "#000",
                  borderRadius: "50px",
                  px: 5,
                  py: 1.5,
                  fontWeight: 700,
                  fontSize: "16px",
                  textTransform: "none",
                  "&:hover": {
                    bgcolor: "#b7eb00",
                  },
                }}
              >
                {loading ? "Generating..." : "Generate"}
              </Button>
            </Box>
          </>
        )}

        {/* Placeholder Tabs */}
        {tab === 1 && (
          <Typography variant="h6">Video Generation Coming Soon</Typography>
        )}

        {tab === 2 && (
          <Typography variant="h6">Theme Generation Coming Soon</Typography>
        )}
      </Container>
    </Box>
  );
}

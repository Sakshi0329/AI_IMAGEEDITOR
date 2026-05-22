import { useEffect, useState } from "react";
import {
  Box,
  Typography,
  Button,
  MenuItem,
  Select,
  FormControl,
  InputLabel,
  Paper,
} from "@mui/material";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../pages/auth/AuthContext";

const AddTemplatePage = () => {
  const { token } = useAuth();
  const navigate = useNavigate();
  const API_URL = import.meta.env.VITE_API_URL;

  const [categories, setCategories] = useState([]);
  const [subCategories, setSubCategories] = useState([]);

  const [selectedCategory, setSelectedCategory] = useState("");
  const [selectedSubCategory, setSelectedSubCategory] = useState("");

  const [files, setFiles] = useState([]);
  const [loading, setLoading] = useState(false);

  /* ---------------- FETCH CATEGORIES ---------------- */
  useEffect(() => {
    fetchCategories();
  }, []);

  const fetchCategories = async () => {
    try {
      const res = await axios.get(`${API_URL}/template-categories`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setCategories(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  /* ---------------- FETCH SUBCATEGORIES ---------------- */
  const fetchSubCategories = async (categoryId) => {
    try {
      console.log("Fetching subcategories for:", categoryId);

      const res = await axios.get(
        `${API_URL}/template-subcategories/category/${categoryId}`,
        {
          headers: { Authorization: `Bearer ${token}` },
        },
      );

      // console.log("SUBCATEGORIES:", res.data);

      setSubCategories(res.data);
    } catch (err) {
      console.error("Subcategory error:", err);
    }
  };

  /* ---------------- CATEGORY CHANGE ---------------- */
  const handleCategoryChange = (value) => {
    setSelectedCategory(value);
    setSelectedSubCategory("");
    setSubCategories([]); // 🔥 IMPORTANT FIX
    fetchSubCategories(value);
  };

  const handleFileChange = (e) => {
    setFiles(e.target.files);
  };

  /* ---------------- UPLOAD ---------------- */
  const handleUpload = async () => {
    if (!selectedCategory) return alert("Select category");
    if (!selectedSubCategory) return alert("Select subcategory");
    if (!files.length) return alert("Select files");

    const formData = new FormData();
    formData.append("categoryId", selectedCategory);
    formData.append("subCategoryId", selectedSubCategory);

    Array.from(files).forEach((file) => formData.append("images", file));

    try {
      setLoading(true);

      await axios.post(`${API_URL}/subcategories/upload`, formData, {
        headers: {
          "Content-Type": "multipart/form-data",
          Authorization: `Bearer ${token}`,
        },
      });

      alert("Uploaded successfully 🎉");
      navigate("/");
    } catch (err) {
      alert(err.response?.data?.message || "Upload failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box sx={{ px: 4, py: 3 }}>
      <Typography variant="h5" fontWeight={600} mb={3}>
        Add Templates
      </Typography>

      <Paper sx={{ p: 3 }}>
        {/* CATEGORY */}
        <FormControl fullWidth sx={{ mb: 2 }}>
          <InputLabel>Category</InputLabel>
          <Select
            value={selectedCategory}
            label="Category"
            onChange={(e) => handleCategoryChange(e.target.value)}
          >
            {categories.map((cat) => (
              <MenuItem key={cat._id} value={cat._id}>
                {cat.name}
              </MenuItem>
            ))}
          </Select>
        </FormControl>

        {/* SUBCATEGORY */}
        <FormControl fullWidth sx={{ mb: 2 }}>
          <InputLabel>SubCategory</InputLabel>
          <Select
            value={selectedSubCategory}
            label="SubCategory"
            onChange={(e) => setSelectedSubCategory(e.target.value)}
            disabled={!selectedCategory}
          >
            {subCategories.map((sub) => (
              <MenuItem key={sub._id} value={sub._id}>
                {sub.name}
              </MenuItem>
            ))}
          </Select>
        </FormControl>

        {/* FILE UPLOAD */}
        <Button variant="contained" component="label">
          Select Images
          <input
            type="file"
            hidden
            multiple
            accept="image/*"
            onChange={handleFileChange}
          />
        </Button>

        {files.length > 0 && (
          <Typography mt={2}>{files.length} file(s) selected</Typography>
        )}

        {/* UPLOAD BUTTON */}
        <Box mt={3}>
          <Button variant="contained" onClick={handleUpload} disabled={loading}>
            {loading ? "Uploading..." : "Upload"}
          </Button>
        </Box>
      </Paper>
    </Box>
  );
};

export default AddTemplatePage;

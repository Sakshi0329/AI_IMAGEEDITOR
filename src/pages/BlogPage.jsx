import {
  Box,
  Typography,
  Grid,
  Card,
  CardContent,
  Button,
  Chip,
} from "@mui/material";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Footer from "../components/Footer";
const categories = [
  "All",
  "AI Jewellery",
  "Ecommerce",
  "Case Studies",
  "Industry Insights",
  "Product Videos",
  "Product Review",
  "AIVX Platform",
];

const blogs = [
  {
    title:
      "How to Build a Consistent Visual Brand for Your Jewelry Store Using Only AI Photography",
    category: "Case Studies",
    date: "May 06, 2026",
    excerpt:
      "Learn how jewelry brands are using AI photography to build a consistent visual identity...",
  },
  {
    title: "How to Photograph Jewelry With Your Phone and AIVX",
    category: "Case Studies",
    date: "April 27, 2026",
    excerpt:
      "Turn simple images into professional ecommerce visuals quickly without a studio.",
  },
  {
    title: "The Future of AI Photography for Jewelry and Fashion",
    category: "Industry Insights",
    date: "April 20, 2026",
    excerpt:
      "AI photography is redefining jewellery and fashion visuals in 2026.",
  },
];

export default function BlogPage() {
  const [selected, setSelected] = useState("All");
  const navigate = useNavigate();
  const filteredBlogs =
    selected === "All" ? blogs : blogs.filter((b) => b.category === selected);

  return (
    <>
      <Box sx={{ px: { xs: 2, md: 10 }, py: 6 }}>
        {/* HEADER */}
        <Typography variant="h3" fontWeight={800} mb={3} textAlign="center">
          Blog & Insights
        </Typography>

        {/* CATEGORY FILTER */}
        <Box sx={{ display: "flex", gap: 1, flexWrap: "wrap", mb: 5 }}>
          {categories.map((cat) => (
            <Chip
              key={cat}
              label={cat}
              clickable
              onClick={() => setSelected(cat)}
              sx={{
                borderRadius: "20px",
                px: 1.5,
                fontWeight: 500,
                bgcolor: selected === cat ? "black" : "#f1f1f1",
                color: selected === cat ? "#fff" : "#000",
              }}
            />
          ))}
        </Box>

        {/* BLOG LIST */}
        <Grid container spacing={4}>
          {filteredBlogs.map((blog, i) => (
            <Grid size={{ xs: 12, md: 6 }} key={i}>
              <Card
                sx={{
                  p: 2,
                  height: "100%",
                  borderRadius: 3,
                  border: "1px solid #eee",
                  transition: "0.3s",
                  "&:hover": {
                    boxShadow: 4,
                    transform: "translateY(-5px)",
                  },
                }}
              >
                <CardContent>
                  {/* CATEGORY + DATE */}
                  <Typography fontSize={14} color="text.secondary">
                    {blog.category} · {blog.date}
                  </Typography>

                  {/* TITLE */}
                  <Typography variant="h6" fontWeight={700} mt={1}>
                    {blog.title}
                  </Typography>

                  {/* EXCERPT */}
                  <Typography color="text.secondary" mt={1}>
                    {blog.excerpt}
                  </Typography>

                  {/* CTA */}
                  <Button sx={{ mt: 2, fontWeight: 600 }}>
                    Read article →
                  </Button>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>

        {/* CTA SECTION */}
        <Box
          sx={{
            mt: 10,
            p: 5,
            textAlign: "center",
            borderRadius: 4,
            bgcolor: "#f8f8f8",
          }}
        >
          <Typography variant="h4" fontWeight={700}>
            Ready to Create Studio-Quality Jewellery Visuals?
          </Typography>

          <Typography color="text.secondary" mt={1}>
            Turn insights into action with AI-powered product photography.
          </Typography>

          <Button
            variant="contained"
            onClick={() => navigate("/contact-us")} // ✅ FIX
            sx={{ mt: 3, px: 4, py: 1.2, borderRadius: 3 }}
          >
            Contact Sales
          </Button>
        </Box>
      </Box>

      <Footer />
    </>
  );
}

import { Box, Typography, TextField, Button, Grid, Paper } from "@mui/material";
import Footer from "../components/Footer";
import { useState } from "react";
const ContactUs = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const handleToggle = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };
  return (
    <>
      <Box sx={{ px: { xs: 2, md: 10 }, py: 6 }}>
        {/* HEADER */}
        <Box textAlign="center" mb={6}>
          <Typography variant="h3" fontWeight={800}>
            Contact Us
          </Typography>

          <Typography mt={2} color="text.secondary">
            Need Better Product Photos Without a Studio? Contact us
          </Typography>

          <Typography mt={1} color="text.secondary">
            We help jewellery brands, fashion labels, and ecommerce sellers
            create professional visuals without expensive shoots.
          </Typography>
        </Box>
        {/* CONTACT INFO */}
        {/* <Grid container spacing={4} mb={6}>
          <Grid item xs={12} md={4}>
            <Paper sx={{ p: 3 }}>
              <Typography fontWeight={700}>Email Us</Typography>
              <Typography mt={1}>aivxproductions@gmail.com</Typography>
            </Paper>
          </Grid>

          <Grid item xs={12} md={4}>
            <Paper sx={{ p: 3 }}>
              <Typography fontWeight={700}>Call Us</Typography>
              <Typography mt={1}>+91 90720 20601</Typography>
            </Paper>
          </Grid>

          <Grid item xs={12} md={4}>
            <Paper sx={{ p: 3 }}>
              <Typography fontWeight={700}>Our Office</Typography>
              <Typography mt={1}>
                2nd Floor UL Cyber Park, Nellikode <br />
                Kozhikode, Kerala, 673016
              </Typography>
            </Paper>
          </Grid>
        </Grid> */}
        {/* FORM */}
        {/* FORM */}
        <Grid container spacing={10} alignItems="stretch">
          {/* LEFT SIDE */}
          <Grid size={{ xs: 12, md: 6, lg: 4 }}>
            <Box display="flex" flexDirection="column" gap={3} height="100%">
              <Paper sx={{ p: 3, width: "100%" }}>
                <Typography fontWeight={700}>Email Us</Typography>
                <Typography mt={1}>aivxproductions@gmail.com</Typography>
              </Paper>

              <Paper sx={{ p: 3 }}>
                <Typography fontWeight={700}>Call Us</Typography>
                <Typography mt={1}>+91 90720 20601</Typography>
              </Paper>

              <Paper sx={{ p: 3 }}>
                <Typography fontWeight={700}>Our Office</Typography>
                <Typography mt={1}>
                  2nd Floor UL Cyber Park, Nellikode <br />
                  Kozhikode, Kerala, 673016
                </Typography>
              </Paper>
            </Box>
          </Grid>

          {/* RIGHT SIDE */}
          <Grid size={{ xs: 12, md: 6, lg: 8 }}>
            <Paper
              sx={{
                p: 5,
                borderRadius: 3,
                height: "100%",
              }}
            >
              <Typography variant="h5" fontWeight={700} mb={3}>
                Send us a Message
              </Typography>

              <Box display="flex" flexDirection="column" gap={3}>
                <TextField fullWidth label="Full Name *" />
                <TextField fullWidth label="Email Address *" />
                <TextField fullWidth label="Phone Number *" />
                <TextField fullWidth label="Company Name (Optional)" />
                <TextField fullWidth multiline rows={5} label="Message *" />

                <Button
                  variant="contained"
                  size="large"
                  fullWidth
                  sx={{ py: 1.5 }}
                >
                  Submit Message
                </Button>
              </Box>
            </Paper>
          </Grid>
        </Grid>
        {/* USE CASE SECTION */}
        <Box mb={8}>
          <Typography variant="h4" fontWeight={700} mb={2}>
            What Brands Use For
          </Typography>

          <Typography color="text.secondary">
            AI jewellery photography, fashion model images, ecommerce visuals,
            lookbooks, and bulk catalogue production.
          </Typography>
        </Box>
        {/* ENTERPRISE */}
        <Box mb={8}>
          <Typography variant="h4" fontWeight={700} mb={2}>
            Enterprise Solutions
          </Typography>

          <Typography color="text.secondary">
            For large catalogues, agencies, and multi-brand workflows, we
            provide custom plans with dedicated support and scalable solutions.
          </Typography>
        </Box>
        {/* FAQ */}
        {/* FAQ */}
        <Box mb={8}>
          <Typography variant="h4" fontWeight={700} mb={3}>
            Frequently Asked Questions
          </Typography>

          {[
            {
              q: "How quickly does AIVX respond?",
              a: "We respond to all enquiries within one business day. For urgent support, WhatsApp is the fastest option.",
            },
            {
              q: "Can I use AIVX for jewellery and fashion?",
              a: "Yes. AIVX supports both jewellery and fashion photography including model-based visuals.",
            },
            {
              q: "Do you offer custom pricing?",
              a: "Yes. We provide custom plans for agencies, large catalogues, and enterprise clients.",
            },
          ].map((item, i) => (
            <Paper
              key={i}
              onClick={() => handleToggle(i)}
              sx={{
                p: 2,
                mb: 2,
                cursor: "pointer",
                transition: "0.3s",
                border: "1px solid #eee",
                "&:hover": { boxShadow: 3 },
              }}
            >
              {/* QUESTION */}
              <Typography fontWeight={600}>{item.q}</Typography>

              {/* ANSWER (TOGGLE) */}
              {openIndex === i && (
                <Typography mt={1} color="text.secondary">
                  {item.a}
                </Typography>
              )}
            </Paper>
          ))}
        </Box>
      </Box>

      <Footer />
    </>
  );
};

export default ContactUs;

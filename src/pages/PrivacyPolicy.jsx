import { Box, Typography } from "@mui/material";
import Footer from "../components/Footer";

const PrivacyPolicy = () => {
  return (
    <>
      <Box sx={{ px: { xs: 3, sm: 6 }, py: 6, maxWidth: 900, mx: "auto" }}>
        <Typography variant="h3" fontWeight={700} sx={{ mb: 4 }}>
          Privacy Policy
        </Typography>

        <Typography variant="body1" sx={{ mb: 2 }}>
          Your privacy is important to us. This Privacy Policy explains how we
          collect, use, and protect your personal information when you use our
          Image Editor platform.
        </Typography>

        <Typography variant="h5" fontWeight={600} sx={{ mt: 3, mb: 1 }}>
          1. Information We Collect
        </Typography>
        <Typography variant="body1" sx={{ mb: 2 }}>
          We may collect information such as your name, email address, account
          details, and usage data to improve your experience.
        </Typography>

        <Typography variant="h5" fontWeight={600} sx={{ mt: 3, mb: 1 }}>
          2. How We Use Your Information
        </Typography>
        <Typography variant="body1" sx={{ mb: 2 }}>
          We use your information to provide and improve our services,
          personalize content, send updates, and ensure the security of our
          platform.
        </Typography>

        <Typography variant="h5" fontWeight={600} sx={{ mt: 3, mb: 1 }}>
          3. Sharing Information
        </Typography>
        <Typography variant="body1" sx={{ mb: 2 }}>
          We do not sell your personal information. We may share data with
          third-party service providers to help operate our platform.
        </Typography>

        <Typography variant="h5" fontWeight={600} sx={{ mt: 3, mb: 1 }}>
          4. Security
        </Typography>
        <Typography variant="body1" sx={{ mb: 2 }}>
          We implement appropriate technical measures to protect your data from
          unauthorized access, loss, or misuse.
        </Typography>

        <Typography variant="body1" sx={{ mt: 4 }}>
          By using our services, you agree to this Privacy Policy. We may update
          this policy from time to time; changes will be posted here.
        </Typography>
      </Box>
      <Footer />
    </>
  );
};

export default PrivacyPolicy;

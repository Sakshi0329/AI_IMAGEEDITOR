import { Box, Typography } from "@mui/material";
import Footer from "../components/Footer";

const TermsAndConditions = () => {
  return (
    <>
      <Box sx={{ px: { xs: 3, sm: 6 }, py: 6, maxWidth: 900, mx: "auto" }}>
        <Typography variant="h3" fontWeight={700} sx={{ mb: 4 }}>
          Terms & Conditions
        </Typography>

        <Typography variant="body1" sx={{ mb: 2 }}>
          Welcome to Image Editor. By using our platform, you agree to comply
          with and be bound by the following terms and conditions:
        </Typography>

        <Typography variant="h5" fontWeight={600} sx={{ mt: 3, mb: 1 }}>
          1. Account Responsibility
        </Typography>
        <Typography variant="body1" sx={{ mb: 2 }}>
          Users are responsible for maintaining the confidentiality of their
          account and password and for restricting access to their account.
        </Typography>

        <Typography variant="h5" fontWeight={600} sx={{ mt: 3, mb: 1 }}>
          2. Usage Guidelines
        </Typography>
        <Typography variant="body1" sx={{ mb: 2 }}>
          You may not use the platform for illegal purposes or upload content
          that violates copyrights, privacy, or applicable laws.
        </Typography>

        <Typography variant="h5" fontWeight={600} sx={{ mt: 3, mb: 1 }}>
          3. Intellectual Property
        </Typography>
        <Typography variant="body1" sx={{ mb: 2 }}>
          All templates, designs, and content provided by Image Editor are
          protected under copyright and cannot be copied or redistributed
          without permission.
        </Typography>

        <Typography variant="h5" fontWeight={600} sx={{ mt: 3, mb: 1 }}>
          4. Limitation of Liability
        </Typography>
        <Typography variant="body1" sx={{ mb: 2 }}>
          Image Editor is not responsible for any damages or losses arising from
          the use of our platform.
        </Typography>

        <Typography variant="body1" sx={{ mt: 4 }}>
          By using Image Editor, you acknowledge that you have read, understood,
          and agree to these terms and conditions.
        </Typography>
      </Box>
      <Footer />
    </>
  );
};

export default TermsAndConditions;

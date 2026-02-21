import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { useTheme, alpha } from "@mui/material/styles";

const ContactPage = () => {
  const theme = useTheme();

  return (
    <Box
      sx={{
        background: `linear-gradient(135deg, ${alpha(theme.palette.primary.main, 0.02)} 0%, ${alpha(theme.palette.primary.light, 0.05)} 100%)`,
        minHeight: "100vh",
        py: { xs: 4, md: 6 },
        pt: { xs: 10, md: 14 },
      }}
    >
      <Container maxWidth="lg">
        <Stack alignItems="center" justifyContent="center" spacing={3}>
          {" "}
          {/* Changed from 5 to 3 */}
          <Box sx={{ textAlign: "center" }}>
            <Typography
              component="h1"
              variant="h2"
              fontWeight="800"
              gutterBottom
              sx={{
                background: `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.primary.dark} 100%)`,
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                fontSize: { xs: "2.5rem", md: "3.5rem" },
                mb: 2,
              }}
            >
              Contact
            </Typography>

            <Typography
              variant="h6"
              color="text.secondary"
              sx={{
                fontSize: { xs: "1rem", md: "1.25rem" },
                maxWidth: "600px",
                mx: "auto",
                lineHeight: 1.6,
              }}
            >
              Transforming Healthcare Documentation Through AI Innovation
            </Typography>

            <Box
              sx={{
                width: "60px",
                height: "3px",
                background: `linear-gradient(90deg, ${theme.palette.primary.main}, ${theme.palette.primary.light})`,
                borderRadius: "2px",
                mx: "auto",
                mt: 3,
              }}
            />
          </Box>
          <iframe
            src="https://api.leadconnectorhq.com/widget/booking/nVIHnSOK83mO4U5dTTyg"
            style={{
              width: "100%",
              height: "900px",
              border: "none",
            }}
            scrolling="no"
            title="Contact Form"
          />
        </Stack>
      </Container>
    </Box>
  );
};

export default ContactPage;

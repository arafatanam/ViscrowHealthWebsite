import {
  Box,
  Container,
  Typography,
  Divider,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Paper,
  Chip,
} from "@mui/material";
import { useTheme, alpha } from "@mui/material/styles";
import GavelIcon from "@mui/icons-material/Gavel";
import EmailIcon from "@mui/icons-material/Email";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import WarningIcon from "@mui/icons-material/Warning";
import CopyrightIcon from "@mui/icons-material/Copyright";
import AccountCircleIcon from "@mui/icons-material/AccountCircle";
import LinkIcon from "@mui/icons-material/Link";
import PrivacyTipIcon from "@mui/icons-material/PrivacyTip";
import CancelIcon from "@mui/icons-material/Cancel";
import UpdateIcon from "@mui/icons-material/Update";
import ScaleIcon from "@mui/icons-material/Scale";

const TermsOfUsePage = () => {
  const theme = useTheme();

  return (
    <Box
      sx={{
        background: `linear-gradient(135deg, ${alpha(theme.palette.primary.main, 0.02)} 0%, ${alpha(theme.palette.primary.light, 0.05)} 100%)`,
        minHeight: "100vh",
        py: { xs: 6, md: 10 },
        pt: { xs: 12, md: 16 },
      }}
    >
      <Container maxWidth="md">
        {/* Header Section */}
        <Paper
          elevation={0}
          sx={{
            p: { xs: 3, md: 5 },
            mb: 4,
            borderRadius: 4,
            background: `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.primary.dark} 100%)`,
            color: "white",
            textAlign: "center",
          }}
        >
          <GavelIcon sx={{ fontSize: 48, mb: 2, opacity: 0.9 }} />
          <Typography
            variant="h3"
            fontWeight="800"
            gutterBottom
            sx={{ fontSize: { xs: "2rem", md: "2.5rem" } }}
          >
            Terms of Use
          </Typography>
          <Typography variant="body1" sx={{ opacity: 0.9, mb: 2 }}>
            Please read these terms carefully before using our services
          </Typography>
          <Chip
            label="Effective Date: January 13, 2025"
            sx={{
              bgcolor: alpha("#fff", 0.2),
              color: "white",
              fontWeight: 500,
              "&:hover": { bgcolor: alpha("#fff", 0.3) },
            }}
          />
        </Paper>

        {/* Quick Navigation */}
        <Paper
          elevation={1}
          sx={{
            p: 3,
            mb: 4,
            borderRadius: 3,
            bgcolor: alpha(theme.palette.primary.main, 0.02),
            border: `1px solid ${alpha(theme.palette.primary.main, 0.1)}`,
          }}
        >
          <Typography variant="subtitle1" fontWeight={600} gutterBottom>
            Quick Navigation
          </Typography>
          <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1 }}>
            {[
              "Eligibility",
              "Use of Services",
              "Intellectual Property",
              "User Accounts",
              "Limitation of Liability",
              "Contact Us",
            ].map((item, index) => (
              <Chip
                key={index}
                label={item}
                size="small"
                sx={{
                  bgcolor: "white",
                  "&:hover": {
                    bgcolor: alpha(theme.palette.primary.main, 0.1),
                  },
                }}
              />
            ))}
          </Box>
        </Paper>

        {/* Main Content Container */}
        <Paper
          elevation={2}
          sx={{
            p: { xs: 3, md: 5 },
            borderRadius: 4,
            bgcolor: "white",
            boxShadow: `0 10px 40px ${alpha(theme.palette.common.black, 0.08)}`,
          }}
        >
          {/* Section 1 */}
          <Box sx={{ mb: 4 }}>
            <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 2 }}>
              <CheckCircleIcon sx={{ color: theme.palette.success.main }} />
              <Typography
                variant="h5"
                fontWeight="700"
                sx={{ color: theme.palette.primary.main }}
              >
                1. Eligibility
              </Typography>
            </Box>
            <Typography
              variant="body1"
              color="text.secondary"
              paragraph
              sx={{ pl: 4 }}
            >
              You must be at least 18 years old to use this website or our
              services. By accessing or using our services, you represent that
              you have the legal capacity to enter into these Terms.
            </Typography>
          </Box>

          <Divider sx={{ my: 4 }} />

          {/* Section 2 */}
          <Box sx={{ mb: 4 }}>
            <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 2 }}>
              <WarningIcon sx={{ color: theme.palette.warning.main }} />
              <Typography
                variant="h5"
                fontWeight="700"
                sx={{ color: theme.palette.primary.main }}
              >
                2. Use of Website and Services
              </Typography>
            </Box>

            <Box sx={{ pl: 4 }}>
              <Typography variant="body1" color="text.secondary" paragraph>
                <strong>2.1 Permitted Use:</strong> You agree to use our website
                and services only for lawful purposes.
              </Typography>

              <Typography variant="body1" color="text.secondary" paragraph>
                <strong>2.2 Prohibited Activities:</strong> You may not:
              </Typography>

              <List dense>
                {[
                  "Introduce viruses, malware, or other harmful technologies.",
                  "Attempt to gain unauthorized access to our systems or data.",
                  "Engage in fraudulent, abusive, or illegal activities.",
                ].map((item, index) => (
                  <ListItem key={index} disableGutters sx={{ py: 0.5 }}>
                    <ListItemIcon sx={{ minWidth: 30 }}>
                      <WarningIcon
                        sx={{ color: theme.palette.error.main, fontSize: 16 }}
                      />
                    </ListItemIcon>
                    <ListItemText
                      primary={item}
                      primaryTypographyProps={{
                        variant: "body2",
                        color: "text.secondary",
                      }}
                    />
                  </ListItem>
                ))}
              </List>
            </Box>
          </Box>

          <Divider sx={{ my: 4 }} />

          {/* Section 3 */}
          <Box sx={{ mb: 4 }}>
            <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 2 }}>
              <CopyrightIcon sx={{ color: theme.palette.info.main }} />
              <Typography
                variant="h5"
                fontWeight="700"
                sx={{ color: theme.palette.primary.main }}
              >
                3. Intellectual Property
              </Typography>
            </Box>
            <Typography
              variant="body1"
              color="text.secondary"
              paragraph
              sx={{ pl: 4 }}
            >
              All content, including text, images, designs, and logos, is the
              exclusive property of <strong>Viscrow Health Inc.</strong> and is
              protected by intellectual property laws. You may not copy,
              reproduce, modify, or distribute any content without prior written
              consent. Any unauthorized use of our intellectual property may
              result in legal action.
            </Typography>
          </Box>

          <Divider sx={{ my: 4 }} />

          {/* Section 4 */}
          <Box sx={{ mb: 4 }}>
            <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 2 }}>
              <AccountCircleIcon sx={{ color: theme.palette.secondary.main }} />
              <Typography
                variant="h5"
                fontWeight="700"
                sx={{ color: theme.palette.primary.main }}
              >
                4. User Accounts
              </Typography>
            </Box>
            <Typography
              variant="body1"
              color="text.secondary"
              paragraph
              sx={{ pl: 4 }}
            >
              If applicable, you are responsible for maintaining the
              confidentiality of your account credentials. Any activity
              conducted under your account is your responsibility.
            </Typography>
          </Box>

          <Divider sx={{ my: 4 }} />

          {/* Section 5 */}
          <Box sx={{ mb: 4 }}>
            <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 2 }}>
              <WarningIcon sx={{ color: theme.palette.error.main }} />
              <Typography
                variant="h5"
                fontWeight="700"
                sx={{ color: theme.palette.primary.main }}
              >
                5. Limitation of Liability
              </Typography>
            </Box>

            <Box sx={{ pl: 4 }}>
              <Typography variant="body1" color="text.secondary" paragraph>
                <strong>No Warranty:</strong> Our services are provided "as is"
                and "as available." We do not guarantee uninterrupted access or
                error-free performance.
              </Typography>

              <Typography variant="body1" color="text.secondary" paragraph>
                <strong>Exclusions:</strong> Viscrow Health Inc. is not liable
                for direct, indirect, incidental, or consequential damages,
                including but not limited to loss of data, revenue, or business
                opportunities.
              </Typography>

              <Typography variant="body1" color="text.secondary" paragraph>
                <strong>Maximum Liability:</strong> In no event will our
                liability exceed the amount you have paid to us, if applicable.
              </Typography>
            </Box>
          </Box>

          <Divider sx={{ my: 4 }} />

          {/* Section 6 */}
          <Box sx={{ mb: 4 }}>
            <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 2 }}>
              <LinkIcon sx={{ color: theme.palette.info.main }} />
              <Typography
                variant="h5"
                fontWeight="700"
                sx={{ color: theme.palette.primary.main }}
              >
                6. Third-Party Links
              </Typography>
            </Box>
            <Typography
              variant="body1"
              color="text.secondary"
              paragraph
              sx={{ pl: 4 }}
            >
              Our website may contain links to third-party websites for your
              convenience. We do not endorse or control their content, privacy
              practices, or terms. Visiting these websites is at your own risk.
            </Typography>
          </Box>

          <Divider sx={{ my: 4 }} />

          {/* Section 7 */}
          <Box sx={{ mb: 4 }}>
            <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 2 }}>
              <PrivacyTipIcon sx={{ color: theme.palette.success.main }} />
              <Typography
                variant="h5"
                fontWeight="700"
                sx={{ color: theme.palette.primary.main }}
              >
                7. Privacy Policy
              </Typography>
            </Box>
            <Typography
              variant="body1"
              color="text.secondary"
              paragraph
              sx={{ pl: 4 }}
            >
              Your use of our services is also governed by our Privacy Policy,
              which explains how we collect, use, and protect your personal
              information. By using our services, you agree to the terms of the
              Privacy Policy.
            </Typography>
          </Box>

          <Divider sx={{ my: 4 }} />

          {/* Section 8 */}
          <Box sx={{ mb: 4 }}>
            <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 2 }}>
              <CancelIcon sx={{ color: theme.palette.error.main }} />
              <Typography
                variant="h5"
                fontWeight="700"
                sx={{ color: theme.palette.primary.main }}
              >
                8. Termination of Use
              </Typography>
            </Box>
            <Typography
              variant="body1"
              color="text.secondary"
              paragraph
              sx={{ pl: 4 }}
            >
              We reserve the right to suspend or terminate your access to our
              services if you violate these Terms or engage in prohibited
              activities.
            </Typography>
          </Box>

          <Divider sx={{ my: 4 }} />

          {/* Section 9 */}
          <Box sx={{ mb: 4 }}>
            <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 2 }}>
              <UpdateIcon sx={{ color: theme.palette.warning.main }} />
              <Typography
                variant="h5"
                fontWeight="700"
                sx={{ color: theme.palette.primary.main }}
              >
                9. Changes to Terms
              </Typography>
            </Box>
            <Typography
              variant="body1"
              color="text.secondary"
              paragraph
              sx={{ pl: 4 }}
            >
              We may update these Terms from time to time. Any changes will take
              effect immediately upon posting. Continued use of our website
              constitutes acceptance of the updated Terms.
            </Typography>
          </Box>

          <Divider sx={{ my: 4 }} />

          {/* Section 10 */}
          <Box sx={{ mb: 4 }}>
            <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 2 }}>
              <ScaleIcon sx={{ color: theme.palette.primary.main }} />
              <Typography
                variant="h5"
                fontWeight="700"
                sx={{ color: theme.palette.primary.main }}
              >
                10. Governing Law and Dispute Resolution
              </Typography>
            </Box>

            <Box sx={{ pl: 4 }}>
              <Typography variant="body1" color="text.secondary" paragraph>
                <strong>10.1 Governing Law:</strong> These Terms are governed by
                the laws of <strong>New York, United States</strong>.
              </Typography>

              <Typography variant="body1" color="text.secondary" paragraph>
                <strong>10.2 Dispute Resolution:</strong> Any disputes will
                first be resolved through good faith negotiation. If unresolved,
                disputes may be submitted to binding arbitration under the rules
                of the <strong>American Arbitration Association</strong>.
              </Typography>
            </Box>
          </Box>

          <Divider sx={{ my: 4 }} />

          {/* Section 11 - Contact */}
          <Box>
            <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 2 }}>
              <EmailIcon sx={{ color: theme.palette.primary.main }} />
              <Typography
                variant="h5"
                fontWeight="700"
                sx={{ color: theme.palette.primary.main }}
              >
                11. Contact Us
              </Typography>
            </Box>

            <Typography
              variant="body1"
              color="text.secondary"
              paragraph
              sx={{ pl: 4 }}
            >
              If you have questions or concerns about these Terms, please reach
              out to us:
            </Typography>

            <Paper
              elevation={0}
              sx={{
                p: 3,
                ml: 4,
                bgcolor: alpha(theme.palette.primary.main, 0.02),
                borderRadius: 3,
                border: `1px solid ${alpha(theme.palette.primary.main, 0.1)}`,
                mt: 2,
              }}
            >
              <Typography variant="h6" fontWeight="600" gutterBottom>
                Viscrow Health Inc.
              </Typography>

              <Box
                sx={{ display: "flex", alignItems: "center", gap: 2, mb: 1.5 }}
              >
                <EmailIcon
                  sx={{ color: theme.palette.primary.main, fontSize: 20 }}
                />
                <Typography variant="body2">
                  <a
                    href="mailto:sofwan@viscrow.com"
                    style={{
                      color: theme.palette.primary.main,
                      textDecoration: "none",
                      fontWeight: 500,
                    }}
                    onMouseEnter={(e) =>
                      (e.currentTarget.style.textDecoration = "underline")
                    }
                    onMouseLeave={(e) =>
                      (e.currentTarget.style.textDecoration = "none")
                    }
                  >
                    sofwan@viscrow.com
                  </a>
                </Typography>
              </Box>

              <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
                <LocationOnIcon
                  sx={{ color: theme.palette.primary.main, fontSize: 20 }}
                />
                <Typography variant="body2" color="text.secondary">
                  418 Broadway, STE N, Albany, NY 12207, USA
                </Typography>
              </Box>
            </Paper>
          </Box>
        </Paper>
      </Container>
    </Box>
  );
};

export default TermsOfUsePage;

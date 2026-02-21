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
import SecurityIcon from "@mui/icons-material/Security";
import CookieIcon from "@mui/icons-material/Cookie";
import GavelIcon from "@mui/icons-material/Gavel";
import EmailIcon from "@mui/icons-material/Email";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import FiberManualRecordIcon from "@mui/icons-material/FiberManualRecord";

const PrivacyPolicyPage = () => {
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
          <SecurityIcon sx={{ fontSize: 48, mb: 2, opacity: 0.9 }} />
          <Typography
            variant="h3"
            fontWeight="800"
            gutterBottom
            sx={{ fontSize: { xs: "2rem", md: "2.5rem" } }}
          >
            Privacy Policy
          </Typography>
          <Typography variant="body1" sx={{ opacity: 0.9, mb: 2 }}>
            Your privacy is important to us. This policy outlines how we handle
            your information.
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

        {/* Table of Contents - Optional but nice */}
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
              "Information We Collect",
              "How We Use Your Information",
              "Sharing Your Information",
              "Your Rights",
              "Cookies Policy",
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

        {/* Section Container */}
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
            <Typography
              variant="h5"
              fontWeight="700"
              gutterBottom
              sx={{ color: theme.palette.primary.main }}
            >
              1. Information We Collect
            </Typography>
            <Typography variant="body1" color="text.secondary" paragraph>
              We collect the following types of information to enhance your
              experience with our services:
            </Typography>

            <Box
              sx={{
                pl: 2,
                borderLeft: `3px solid ${alpha(theme.palette.primary.main, 0.2)}`,
                mb: 3,
              }}
            >
              <Typography variant="subtitle1" fontWeight="600" gutterBottom>
                1.1 Personal Information
              </Typography>
              <Typography variant="body2" color="text.secondary" paragraph>
                Name, email address, phone number, and other contact details you
                voluntarily provide.
              </Typography>
            </Box>

            <Box
              sx={{
                pl: 2,
                borderLeft: `3px solid ${alpha(theme.palette.primary.main, 0.2)}`,
                mb: 3,
              }}
            >
              <Typography variant="subtitle1" fontWeight="600" gutterBottom>
                1.2 Usage Data
              </Typography>
              <Typography variant="body2" color="text.secondary" paragraph>
                Information such as your IP address, browser type, operating
                system, pages viewed, time spent on our website, and referring
                URLs.
              </Typography>
            </Box>

            <Box
              sx={{
                pl: 2,
                borderLeft: `3px solid ${alpha(theme.palette.primary.main, 0.2)}`,
              }}
            >
              <Typography variant="subtitle1" fontWeight="600" gutterBottom>
                1.3 Cookies and Tracking Technologies
              </Typography>
              <Typography variant="body2" color="text.secondary">
                We use cookies and similar technologies to enhance your user
                experience, analyze website traffic, and understand user
                preferences.
              </Typography>
            </Box>
          </Box>

          <Divider sx={{ my: 4 }} />

          {/* Section 2 */}
          <Box sx={{ mb: 4 }}>
            <Typography
              variant="h5"
              fontWeight="700"
              gutterBottom
              sx={{ color: theme.palette.primary.main }}
            >
              2. How We Use Your Information
            </Typography>
            <Typography variant="body1" color="text.secondary" paragraph>
              We process the information collected for the following purposes:
            </Typography>
            <List dense>
              {[
                "To Provide Services: Deliver and manage the services you request.",
                "To Communicate: Respond to inquiries, send service-related updates, and communicate changes.",
                "To Optimize User Experience: Analyze website usage, improve content, and enhance functionality.",
                "For Marketing (With Consent): Send promotional materials if you opt-in.",
              ].map((item, index) => (
                <ListItem key={index} disableGutters sx={{ py: 0.5 }}>
                  <ListItemIcon sx={{ minWidth: 30 }}>
                    <CheckCircleIcon
                      sx={{ color: theme.palette.success.main, fontSize: 18 }}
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

          <Divider sx={{ my: 4 }} />

          {/* Section 3 */}
          <Box sx={{ mb: 4 }}>
            <Typography
              variant="h5"
              fontWeight="700"
              gutterBottom
              sx={{ color: theme.palette.primary.main }}
            >
              3. Sharing Your Information
            </Typography>
            <Typography variant="body1" color="text.secondary" paragraph>
              We respect your privacy and do not sell your personal information.
              However, we may share your data in the following scenarios:
            </Typography>
            <List dense>
              {[
                "Service Providers: With trusted third-party partners for services such as hosting, analytics, payment processing, and customer support.",
                "Legal Compliance: When required by law, legal processes, or to protect the rights, safety, or property of our users and business.",
              ].map((item, index) => (
                <ListItem key={index} disableGutters sx={{ py: 0.5 }}>
                  <ListItemIcon sx={{ minWidth: 30 }}>
                    <FiberManualRecordIcon
                      sx={{ color: theme.palette.primary.main, fontSize: 8 }}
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

          <Divider sx={{ my: 4 }} />

          {/* Sections 4-6 combined with better spacing */}
          {[
            {
              number: "4",
              title: "Data Retention",
              content:
                "We retain your personal data for as long as necessary to fulfill the purposes outlined in this Privacy Policy, comply with legal obligations, or resolve disputes.",
            },
            {
              number: "5",
              title: "Data Security",
              content:
                "We implement industry-standard security measures, such as encryption and firewalls, to protect your data. While we strive to secure your information, no transmission method is 100% secure, and we encourage users to exercise caution.",
            },
            {
              number: "6",
              title: "International Data Transfers",
              content:
                "If you access our services outside the United States, your data may be transferred and processed in compliance with applicable data protection laws.",
            },
          ].map((section) => (
            <Box key={section.number} sx={{ mb: 4 }}>
              <Typography
                variant="h5"
                fontWeight="700"
                gutterBottom
                sx={{ color: theme.palette.primary.main }}
              >
                {section.number}. {section.title}
              </Typography>
              <Typography variant="body2" color="text.secondary" paragraph>
                {section.content}
              </Typography>
            </Box>
          ))}

          <Divider sx={{ my: 4 }} />

          {/* Section 7 - Cookies */}
          <Box sx={{ mb: 4 }}>
            <Typography
              variant="h5"
              fontWeight="700"
              gutterBottom
              sx={{ color: theme.palette.primary.main }}
            >
              7. Cookies Policy
            </Typography>
            <Typography variant="body1" color="text.secondary" paragraph>
              We use the following types of cookies:
            </Typography>
            <List>
              {[
                {
                  type: "Essential Cookies",
                  desc: "Required for website functionality.",
                },
                {
                  type: "Performance Cookies",
                  desc: "Track website usage for optimization.",
                },
                {
                  type: "Targeting Cookies",
                  desc: "Provide tailored advertising and recommendations.",
                },
              ].map((cookie, index) => (
                <ListItem key={index} disableGutters sx={{ py: 0.5 }}>
                  <ListItemIcon>
                    <CookieIcon
                      sx={{ color: theme.palette.warning.main, fontSize: 20 }}
                    />
                  </ListItemIcon>
                  <ListItemText
                    primary={
                      <Typography variant="body2">
                        <strong>{cookie.type}:</strong> {cookie.desc}
                      </Typography>
                    }
                  />
                </ListItem>
              ))}
            </List>
            <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
              You can manage or disable cookies through your browser settings.
            </Typography>
          </Box>

          <Divider sx={{ my: 4 }} />

          {/* Section 8 - Your Rights */}
          <Box sx={{ mb: 4 }}>
            <Typography
              variant="h5"
              fontWeight="700"
              gutterBottom
              sx={{ color: theme.palette.primary.main }}
            >
              8. Your Rights
            </Typography>
            <List dense>
              {[
                "Access and Correction: Request access to and correction of your personal data.",
                "Data Portability: Receive your data in a portable format where applicable.",
                "Opt-Out: Withdraw consent for marketing communications at any time.",
                "Deletion: Request deletion of your personal data where permissible by law.",
                "Cookie Preferences: Manage your cookie preferences through your browser settings or our cookie banner.",
              ].map((item, index) => (
                <ListItem key={index} disableGutters sx={{ py: 0.5 }}>
                  <ListItemIcon sx={{ minWidth: 30 }}>
                    <CheckCircleIcon
                      sx={{ color: theme.palette.success.main, fontSize: 18 }}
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

          <Divider sx={{ my: 4 }} />

          {/* Sections 9-10 */}
          {[
            {
              number: "9",
              title: "Changes to This Policy",
              content:
                "We may update this Privacy Policy periodically to reflect changes in our practices or applicable laws. Updates will be posted on this page with an updated effective date.",
            },
            {
              number: "10",
              title: "Governing Law and Dispute Resolution",
              content: (
                <>
                  <Typography variant="body2" color="text.secondary" paragraph>
                    <strong>10.1 Governing Law:</strong> These Terms are
                    governed by the laws of{" "}
                    <strong>New York, United States</strong>.
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    <strong>10.2 Dispute Resolution:</strong> Any disputes will
                    first be resolved through good faith negotiation. If
                    unresolved, disputes may be submitted to binding arbitration
                    under the rules of the{" "}
                    <strong>American Arbitration Association</strong>.
                  </Typography>
                </>
              ),
            },
          ].map((section) => (
            <Box key={section.number} sx={{ mb: 4 }}>
              <Typography
                variant="h5"
                fontWeight="700"
                gutterBottom
                sx={{ color: theme.palette.primary.main }}
              >
                {section.number}. {section.title}
              </Typography>
              {typeof section.content === "string" ? (
                <Typography variant="body2" color="text.secondary" paragraph>
                  {section.content}
                </Typography>
              ) : (
                section.content
              )}
            </Box>
          ))}

          <Divider sx={{ my: 4 }} />

          {/* Section 11 - Contact */}
          <Box>
            <Typography
              variant="h5"
              fontWeight="700"
              gutterBottom
              sx={{ color: theme.palette.primary.main }}
            >
              11. Contact Us
            </Typography>
            <Typography variant="body1" color="text.secondary" paragraph>
              If you have questions or concerns about these Terms, please reach
              out to us:
            </Typography>

            <Paper
              elevation={0}
              sx={{
                p: 3,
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

export default PrivacyPolicyPage;

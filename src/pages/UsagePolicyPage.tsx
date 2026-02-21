import {
  Container,
  Typography,
  Box,
  Paper,
  Divider,
  Chip,
} from "@mui/material";
import { useTheme, alpha } from "@mui/material/styles";
import UsageSummary from "../components/UsagePolicyComponents/UsageSummary";
import AIFunctionalityTable from "../components/UsagePolicyComponents/AIFunctionalityTable";
import Limitations from "../components/UsagePolicyComponents/Limitations";
import ProhibitedUses from "../components/UsagePolicyComponents/ProhibitedUses";
import DataHandlingRetention from "../components/UsagePolicyComponents/DataHandlingRetention";
import SecurityProgram from "../components/UsagePolicyComponents/SecurityProgram";
import RegulatoryCompliance from "../components/UsagePolicyComponents/RegulatoryCompliance";
import PolicySections from "../components/UsagePolicyComponents/PolicySections";
import UsagePurpose from "../components/UsagePolicyComponents/UsagePurpose";
import RuleIcon from "@mui/icons-material/Rule";
import UpdateIcon from "@mui/icons-material/Update";

export default function UsagePolicyPage() {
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
      <Container maxWidth="lg">
        {/* Header Section */}
        <Paper
          elevation={0}
          sx={{
            p: { xs: 4, md: 6 },
            mb: 5,
            borderRadius: 4,
            background: `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.primary.dark} 100%)`,
            color: "white",
            textAlign: "center",
            position: "relative",
            overflow: "hidden",
          }}
        >
          {/* Decorative elements */}
          <Box
            sx={{
              position: "absolute",
              top: -20,
              right: -20,
              width: 150,
              height: 150,
              borderRadius: "50%",
              background: alpha("#fff", 0.1),
              zIndex: 1,
            }}
          />
          <Box
            sx={{
              position: "absolute",
              bottom: -30,
              left: -30,
              width: 200,
              height: 200,
              borderRadius: "50%",
              background: alpha("#fff", 0.05),
              zIndex: 1,
            }}
          />

          <Box sx={{ position: "relative", zIndex: 2 }}>
            <RuleIcon sx={{ fontSize: 64, mb: 2, opacity: 0.9 }} />
            <Typography
              variant="h2"
              component="h1"
              fontWeight="800"
              gutterBottom
              sx={{
                fontSize: { xs: "2.5rem", md: "3.5rem" },
                textShadow: "0 2px 4px rgba(0,0,0,0.2)",
              }}
            >
              Usage Policy
            </Typography>
            <Typography
              variant="h6"
              sx={{
                opacity: 0.95,
                maxWidth: "700px",
                mx: "auto",
                mb: 3,
                fontWeight: 400,
              }}
            >
              Guidelines for responsible and ethical use of Viscrow Health's
              AI-powered services
            </Typography>

            <Box
              sx={{
                display: "flex",
                justifyContent: "center",
                gap: 2,
                flexWrap: "wrap",
              }}
            >
              <Chip
                icon={<UpdateIcon />}
                label="Last Updated: January 2025"
                sx={{
                  bgcolor: alpha("#fff", 0.2),
                  color: "white",
                  "& .MuiChip-icon": { color: "white" },
                  "&:hover": { bgcolor: alpha("#fff", 0.3) },
                }}
              />
              <Chip
                label="Version 2.0"
                sx={{
                  bgcolor: alpha("#fff", 0.2),
                  color: "white",
                  "&:hover": { bgcolor: alpha("#fff", 0.3) },
                }}
              />
            </Box>
          </Box>
        </Paper>

        {/* Quick Navigation */}
        <Paper
          elevation={1}
          sx={{
            p: 3,
            mb: 5,
            borderRadius: 3,
            bgcolor: alpha(theme.palette.primary.main, 0.02),
            border: `1px solid ${alpha(theme.palette.primary.main, 0.1)}`,
          }}
        >
          <Typography
            variant="subtitle1"
            fontWeight={600}
            gutterBottom
            sx={{ color: theme.palette.primary.main }}
          >
            Quick Navigation
          </Typography>
          <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1 }}>
            {[
              "Summary",
              "Purpose",
              "AI Functionality",
              "Limitations",
              "Prohibited Uses",
              "Data Handling",
              "Security",
              "Compliance",
              "Policy Sections",
            ].map((item, index) => (
              <Chip
                key={index}
                label={item}
                size="small"
                sx={{
                  bgcolor: "white",
                  "&:hover": {
                    bgcolor: alpha(theme.palette.primary.main, 0.1),
                    borderColor: theme.palette.primary.main,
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
          {/* Component Sections with decorative headers */}
          <Box sx={{ mb: 4 }}>
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                gap: 2,
                mb: 3,
                pb: 1,
                borderBottom: `2px solid ${alpha(theme.palette.primary.main, 0.2)}`,
              }}
            >
              <Box
                sx={{
                  width: 8,
                  height: 8,
                  borderRadius: "50%",
                  bgcolor: theme.palette.primary.main,
                  boxShadow: `0 0 0 4px ${alpha(theme.palette.primary.main, 0.2)}`,
                }}
              />
              <Typography
                variant="h5"
                fontWeight="700"
                sx={{ color: theme.palette.primary.main }}
              >
                Overview
              </Typography>
            </Box>
            <UsageSummary />
          </Box>

          <Divider sx={{ my: 5 }} />

          <Box sx={{ mb: 4 }}>
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                gap: 2,
                mb: 3,
                pb: 1,
                borderBottom: `2px solid ${alpha(theme.palette.primary.main, 0.2)}`,
              }}
            >
              <Box
                sx={{
                  width: 8,
                  height: 8,
                  borderRadius: "50%",
                  bgcolor: theme.palette.primary.main,
                  boxShadow: `0 0 0 4px ${alpha(theme.palette.primary.main, 0.2)}`,
                }}
              />
              <Typography
                variant="h5"
                fontWeight="700"
                sx={{ color: theme.palette.primary.main }}
              >
                Purpose & Functionality
              </Typography>
            </Box>
            <UsagePurpose />
            <Box sx={{ mt: 4 }}>
              <AIFunctionalityTable />
            </Box>
          </Box>

          <Divider sx={{ my: 5 }} />

          <Box sx={{ mb: 4 }}>
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                gap: 2,
                mb: 3,
                pb: 1,
                borderBottom: `2px solid ${alpha(theme.palette.primary.main, 0.2)}`,
              }}
            >
              <Box
                sx={{
                  width: 8,
                  height: 8,
                  borderRadius: "50%",
                  bgcolor: theme.palette.primary.main,
                  boxShadow: `0 0 0 4px ${alpha(theme.palette.primary.main, 0.2)}`,
                }}
              />
              <Typography
                variant="h5"
                fontWeight="700"
                sx={{ color: theme.palette.primary.main }}
              >
                Limitations & Restrictions
              </Typography>
            </Box>
            <Limitations />
            <Box sx={{ mt: 4 }}>
              <ProhibitedUses />
            </Box>
          </Box>

          <Divider sx={{ my: 5 }} />

          <Box sx={{ mb: 4 }}>
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                gap: 2,
                mb: 3,
                pb: 1,
                borderBottom: `2px solid ${alpha(theme.palette.primary.main, 0.2)}`,
              }}
            >
              <Box
                sx={{
                  width: 8,
                  height: 8,
                  borderRadius: "50%",
                  bgcolor: theme.palette.primary.main,
                  boxShadow: `0 0 0 4px ${alpha(theme.palette.primary.main, 0.2)}`,
                }}
              />
              <Typography
                variant="h5"
                fontWeight="700"
                sx={{ color: theme.palette.primary.main }}
              >
                Data & Security
              </Typography>
            </Box>
            <DataHandlingRetention />
            <Box sx={{ mt: 4 }}>
              <SecurityProgram />
            </Box>
          </Box>

          <Divider sx={{ my: 5 }} />

          <Box sx={{ mb: 4 }}>
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                gap: 2,
                mb: 3,
                pb: 1,
                borderBottom: `2px solid ${alpha(theme.palette.primary.main, 0.2)}`,
              }}
            >
              <Box
                sx={{
                  width: 8,
                  height: 8,
                  borderRadius: "50%",
                  bgcolor: theme.palette.primary.main,
                  boxShadow: `0 0 0 4px ${alpha(theme.palette.primary.main, 0.2)}`,
                }}
              />
              <Typography
                variant="h5"
                fontWeight="700"
                sx={{ color: theme.palette.primary.main }}
              >
                Compliance & Policies
              </Typography>
            </Box>
            <RegulatoryCompliance />
            <Box sx={{ mt: 4 }}>
              <PolicySections />
            </Box>
          </Box>
        </Paper>

        {/* Footer Note */}
        <Box
          sx={{
            mt: 4,
            textAlign: "center",
            p: 3,
            borderRadius: 2,
            bgcolor: alpha(theme.palette.primary.main, 0.02),
          }}
        >
          <Typography variant="body2" color="text.secondary">
            By using Viscrow Health services, you agree to comply with this
            Usage Policy. For questions or concerns, please contact us at{" "}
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
      </Container>
    </Box>
  );
}

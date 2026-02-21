import React from "react";
import {
  Box,
  Container,
  Typography,
  Grid,
  Button,
  Stack,
  Divider,
  Card,
  CardContent,
  Chip,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Paper,
  useTheme,
  LinearProgress,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from "@mui/material";
import { alpha } from "@mui/material/styles";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import SecurityIcon from "@mui/icons-material/Security";
import SpeedIcon from "@mui/icons-material/Speed";
import InsightsIcon from "@mui/icons-material/Insights";
import IntegrationInstructionsIcon from "@mui/icons-material/IntegrationInstructions";
import SupportAgentIcon from "@mui/icons-material/SupportAgent";
import AccountBalanceIcon from "@mui/icons-material/AccountBalance";
import TrendingUpIcon from "@mui/icons-material/TrendingUp";
import AssignmentTurnedInIcon from "@mui/icons-material/AssignmentTurnedIn";
import AutorenewIcon from "@mui/icons-material/Autorenew";
import VerifiedUserIcon from "@mui/icons-material/VerifiedUser";
import CloudDoneIcon from "@mui/icons-material/CloudDone";
import ReceiptIcon from "@mui/icons-material/Receipt";
import DiamondIcon from "@mui/icons-material/Diamond";
import MicIcon from "@mui/icons-material/Mic";
import CodeIcon from "@mui/icons-material/Code";
import SendIcon from "@mui/icons-material/Send";
import TrackChangesIcon from "@mui/icons-material/TrackChanges";
import PaymentIcon from "@mui/icons-material/Payment";
import GavelIcon from "@mui/icons-material/Gavel";
import DescriptionIcon from "@mui/icons-material/Description";
import LoopIcon from "@mui/icons-material/Loop";
import TimelineIcon from "@mui/icons-material/Timeline";
import CalculateIcon from "@mui/icons-material/Calculate";

const MotionBox = motion(Box as any);
const MotionCard = motion(Card as any);

// Animation variants
const fadeInUpVariant = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: "easeOut" as const,
      delay: i * 0.1,
    },
  }),
};

const scaleVariant = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.5,
      ease: "easeOut" as const,
    },
  },
};

const MedicalBillingSolutions = () => {
  const theme = useTheme();
  const navigate = useNavigate();

  const handleContactNavigation = () => {
    navigate("/contact");
  };

  // Enhanced core features with more detailed information
  const coreFeatures = [
    {
      icon: <MicIcon />,
      title: "AI Voice Scribe",
      description:
        "Real-time voice transcription with intelligent medical coding using specialized medical terminology",
      color: "#0EA5E9",
      gradient: "linear-gradient(135deg, #0EA5E9 0%, #38BDF8 100%)",
      details:
        "Converts medical conversations into structured clinical notes usable for billing and charting",
    },
    {
      icon: <CodeIcon />,
      title: "Intelligent Coding",
      description:
        "AI-powered coding with validation and compliance checks using deterministic rules engine",
      color: "#7C3AED",
      gradient: "linear-gradient(135deg, #7C3AED 0%, #A855F7 100%)",
      details:
        "Hybrid approach: LLMs + RAG for context combined with rules for NCCI, LCD/NCD, and payer edits",
    },
    {
      icon: <SendIcon />,
      title: "AI-Powered Claims Management",
      description:
        "Submit and track claims with intelligent validation and error prevention",
      color: "#0EA5E9",
      gradient: "linear-gradient(135deg, #0EA5E9 0%, #38BDF8 100%)",
      details: "Automated scrub and validation to submit clean claims",
    },
    {
      icon: <PaymentIcon />,
      title: "ERA Auto-Posting",
      description:
        "Automated payment posting and reconciliation with real-time tracking",
      color: "#D4AF37",
      gradient: "linear-gradient(135deg, #D4AF37 0%, #E6C547 100%)",
      highlight: true,
      details:
        "Zero manual intervention required - automatic ERA processing, reconciliation, and adjustment handling",
    },
    {
      icon: <GavelIcon />,
      title: "Intelligent Denial Management",
      description:
        "AI-powered denial prevention and automated appeals with supporting documentation",
      color: "#F59E0B",
      gradient: "linear-gradient(135deg, #F59E0B 0%, #FCD34D 100%)",
      details:
        "Detects denial patterns and automates appeals with supporting documentation",
    },
    {
      icon: <TrendingUpIcon />,
      title: "Revenue Cycle Analytics",
      description:
        "Monitor key metrics including days in A/R, collection rates, and denial trends",
      color: "#059669",
      gradient: "linear-gradient(135deg, #059669 0%, #34D399 100%)",
      details: "Real-time dashboards for complete revenue cycle transparency",
    },
    {
      icon: <IntegrationInstructionsIcon />,
      title: "Seamless EHR Integration",
      description:
        "Compatible with 50+ EHR systems for seamless data synchronization",
      color: "#7C3AED",
      gradient: "linear-gradient(135deg, #7C3AED 0%, #A855F7 100%)",
      details: "API-first architecture for custom workflows",
    },
    {
      icon: <SecurityIcon />,
      title: "Enterprise Security",
      description:
        "Bank-level encryption with HIPAA compliance and SOC 2 Type II certification",
      color: "#DC2626",
      gradient: "linear-gradient(135deg, #DC2626 0%, #F87171 100%)",
      details:
        "256-bit SSL encryption, regular audits, RBAC, and comprehensive audit logging",
    },
  ];

  // Performance metrics section
  const performanceMetrics = [
    {
      metric: "First-pass clean claim rate",
      value: "96%",
      icon: <CheckCircleIcon />,
      color: "#059669",
    },
    {
      metric: "Fewer preventable denials",
      value: "40%",
      icon: <AutorenewIcon />,
      color: "#0EA5E9",
    },
    {
      metric: "Workflow automated (note → cash)",
      value: "80%",
      icon: <LoopIcon />,
      color: "#7C3AED",
    },
    {
      metric: "Hours saved per provider/week",
      value: "15 hrs",
      icon: <SpeedIcon />,
      color: "#D4AF37",
    },
    {
      metric: "Auto-Reconciliation Rate",
      value: "99.8%",
      icon: <CloudDoneIcon />,
      color: "#059669",
    },
    {
      metric: "Documentation time reduction",
      value: "90%",
      icon: <TimelineIcon />,
      color: "#F59E0B",
    },
  ];

  // Marketing outcome numbers
  const outcomeMetrics = [
    {
      label: "Reduction in billing-related admin time",
      value: "68%",
      trend: "down",
    },
    { label: "Increase in clean claim rates", value: "32%", trend: "up" },
    { label: "Faster payment collection", value: "45%", trend: "up" },
    {
      label: "Average annual revenue recovery",
      value: "$240,000",
      trend: "up",
    },
    {
      label: "Reduction in coding-related denials",
      value: "89%",
      trend: "down",
    },
  ];

  // Baseline practice statistics
  const baselineStats = [
    { stat: "Average time on billing tasks", value: "14 hrs/week" },
    { stat: "Manual billing error rates", value: "30-40%" },
    { stat: "Claim denial rate increase (5 years)", value: "23%" },
    { stat: "Time to process single claim manually", value: "5-7 min" },
  ];

  // Cost comparison data
  const costComparison = {
    traditional: { cost: "$290,000", label: "Traditional Manual Billing" },
    viscrow: { cost: "$95,000", label: "With Viscrow Health" },
    benefit: { value: "+$195,000", label: "Net Annual Benefit" },
  };

  // Complete workflow steps with icons
  const workflowSteps = [
    {
      step: "1",
      title: "AI Voice Scribe",
      description:
        "Real-time voice transcription with intelligent medical coding",
      icon: <MicIcon />,
      color: "#0EA5E9",
    },
    {
      step: "2",
      title: "Intelligent Coding",
      description:
        "AI-powered medical coding with validation and compliance checks",
      icon: <CodeIcon />,
      color: "#7C3AED",
    },
    {
      step: "3",
      title: "Claim Submission",
      description:
        "Submit clean claims with automated scrubbing and validation",
      icon: <SendIcon />,
      color: "#059669",
    },
    {
      step: "4",
      title: "Status Tracking",
      description: "Real-time claim status monitoring and analytics",
      icon: <TrackChangesIcon />,
      color: "#F59E0B",
    },
    {
      step: "5",
      title: "ERA Auto-Posting",
      description: "Automated payment posting and reconciliation",
      icon: <PaymentIcon />,
      color: "#D4AF37",
    },
    {
      step: "6",
      title: "Denial Management",
      description: "AI-powered denial prevention and automated appeals",
      icon: <GavelIcon />,
      color: "#DC2626",
    },
    {
      step: "7",
      title: "Invoice Generation",
      description: "Automated patient billing and payment processing",
      icon: <DescriptionIcon />,
      color: "#7C3AED",
    },
    {
      step: "8",
      title: "Follow-up Claims",
      description: "Automated follow-up and collection management",
      icon: <LoopIcon />,
      color: "#0EA5E9",
    },
  ];

  // Security features
  const securityFeatures = [
    "HIPAA compliant infrastructure",
    "SOC 2 Type II certification",
    "256-bit SSL encryption for data in transit",
    "Regular security audits and penetration testing",
    "Role-based access control (RBAC)",
    "Comprehensive audit logging",
    "Business Associate Agreement (BAA) available",
    "Automatic audio deletion after transcription",
  ];

  return (
    <Box sx={{ backgroundColor: "#f5f7fa", minHeight: "100vh" }}>
      {/* Hero Section - Full width content */}
      <Box
        sx={{
          background: `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.primary.dark} 100%)`,
          color: "white",
          py: 12,
          pt: 16,
          position: "relative",
          overflow: "hidden",
        }}
      >
        <Container maxWidth="lg">
          <Grid container spacing={6} alignItems="center">
            <Grid item xs={12}>
              <MotionBox
                initial="hidden"
                animate="visible"
                variants={fadeInUpVariant}
                custom={0}
                sx={{ textAlign: "center", maxWidth: 900, mx: "auto" }}
              >
                <Typography
                  variant="h2"
                  fontWeight={700}
                  mb={2}
                  sx={{ fontSize: { xs: "2.5rem", md: "3.5rem" } }}
                >
                  Complete Revenue Cycle Automation
                </Typography>
                <Typography variant="h5" mb={3} sx={{ opacity: 0.95 }}>
                  From clinical notes to paid claims — we take care of it all
                  while you focus on your patients.
                </Typography>
                <Typography
                  variant="body1"
                  mb={4}
                  sx={{ opacity: 0.9, maxWidth: 700, mx: "auto" }}
                >
                  Higher clean-claim rates, fewer denials, and less time spent
                  on billing with our billing-first approach.
                </Typography>
                <Stack
                  direction={{ xs: "column", sm: "row" }}
                  spacing={2}
                  mb={4}
                  justifyContent="center"
                >
                  <Button
                    variant="contained"
                    size="large"
                    onClick={handleContactNavigation}
                    sx={{
                      bgcolor: "white",
                      color: theme.palette.primary.main,
                      px: 4,
                      "&:hover": { bgcolor: alpha("#fff", 0.9) },
                    }}
                  >
                    Schedule Demo
                  </Button>
                  <Button
                    variant="outlined"
                    size="large"
                    onClick={handleContactNavigation}
                    sx={{
                      borderColor: "white",
                      color: "white",
                      px: 4,
                      "&:hover": {
                        borderColor: "white",
                        bgcolor: alpha("#fff", 0.1),
                      },
                    }}
                  >
                    Learn More
                  </Button>
                </Stack>
                <Stack
                  direction="row"
                  spacing={2}
                  flexWrap="wrap"
                  gap={1}
                  justifyContent="center"
                >
                  <Chip
                    icon={<VerifiedUserIcon />}
                    label="HIPAA Compliant"
                    sx={{ bgcolor: alpha("#fff", 0.2), color: "white" }}
                  />
                  <Chip
                    icon={<CloudDoneIcon />}
                    label="SOC 2 Type II"
                    sx={{ bgcolor: alpha("#fff", 0.2), color: "white" }}
                  />
                  <Chip
                    label="30-Day Free Trial"
                    sx={{ bgcolor: alpha("#fff", 0.2), color: "white" }}
                  />
                </Stack>
              </MotionBox>
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* Performance Metrics Dashboard */}
      <Container maxWidth="lg" sx={{ py: 8 }}>
        <MotionBox
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={fadeInUpVariant}
          custom={0}
          textAlign="center"
          mb={6}
        >
          <Typography variant="h3" fontWeight={600} mb={2}>
            Proven Results You Can Trust
          </Typography>
          <Typography
            variant="h6"
            color="text.secondary"
            maxWidth="md"
            mx="auto"
          >
            Real metrics from practices using Viscrow Health
          </Typography>
        </MotionBox>

        <Grid container spacing={3}>
          {performanceMetrics.map((metric, index) => (
            <Grid item xs={12} sm={6} md={4} key={index}>
              <MotionBox
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.3 }}
                variants={scaleVariant}
                custom={index}
              >
                <Paper
                  sx={{
                    p: 3,
                    textAlign: "center",
                    height: "100%",
                    transition: "transform 0.3s",
                    "&:hover": { transform: "translateY(-4px)" },
                  }}
                >
                  <Box
                    sx={{
                      width: 60,
                      height: 60,
                      borderRadius: "50%",
                      bgcolor: alpha(metric.color, 0.1),
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      mx: "auto",
                      mb: 2,
                    }}
                  >
                    {React.cloneElement(metric.icon, {
                      sx: { fontSize: 30, color: metric.color },
                    })}
                  </Box>
                  <Typography
                    variant="h3"
                    fontWeight={700}
                    sx={{ color: metric.color, mb: 1 }}
                  >
                    {metric.value}
                  </Typography>
                  <Typography variant="body1" color="text.secondary">
                    {metric.metric}
                  </Typography>
                </Paper>
              </MotionBox>
            </Grid>
          ))}
        </Grid>
      </Container>

      {/* Baseline Stats & Outcome Metrics */}
      <Box sx={{ bgcolor: "white", py: 8 }}>
        <Container maxWidth="lg">
          <Grid container spacing={6}>
            <Grid item xs={12} md={6}>
              <Typography variant="h5" fontWeight={600} mb={3}>
                Industry Baseline Statistics
              </Typography>
              <Stack spacing={2}>
                {baselineStats.map((stat, index) => (
                  <Paper
                    key={index}
                    sx={{
                      p: 2,
                      bgcolor: alpha(theme.palette.error.main, 0.02),
                      border: `1px solid ${alpha(theme.palette.error.main, 0.1)}`,
                    }}
                  >
                    <Stack
                      direction="row"
                      justifyContent="space-between"
                      alignItems="center"
                    >
                      <Typography variant="body1">{stat.stat}</Typography>
                      <Typography
                        variant="h6"
                        fontWeight={600}
                        color="error.main"
                      >
                        {stat.value}
                      </Typography>
                    </Stack>
                  </Paper>
                ))}
              </Stack>
            </Grid>
            <Grid item xs={12} md={6}>
              <Typography variant="h5" fontWeight={600} mb={3}>
                Improvement With Viscrow
              </Typography>
              <Stack spacing={2}>
                {outcomeMetrics.map((metric, index) => (
                  <Paper
                    key={index}
                    sx={{
                      p: 2,
                      bgcolor: alpha(theme.palette.success.main, 0.02),
                      border: `1px solid ${alpha(theme.palette.success.main, 0.1)}`,
                    }}
                  >
                    <Stack
                      direction="row"
                      justifyContent="space-between"
                      alignItems="center"
                    >
                      <Typography variant="body1">{metric.label}</Typography>
                      <Typography
                        variant="h6"
                        fontWeight={600}
                        color="success.main"
                      >
                        {metric.value}
                      </Typography>
                    </Stack>
                  </Paper>
                ))}
              </Stack>
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* Cost Comparison Section */}
      <Container maxWidth="lg" sx={{ py: 8 }}>
        <Grid container spacing={4} alignItems="center">
          <Grid item xs={12} md={7}>
            <Typography variant="h4" fontWeight={600} mb={3}>
              Annual Cost Comparison
            </Typography>
            <TableContainer component={Paper} elevation={3}>
              <Table>
                <TableHead
                  sx={{ bgcolor: alpha(theme.palette.primary.main, 0.05) }}
                >
                  <TableRow>
                    <TableCell>
                      <Typography fontWeight={600}>Billing Method</Typography>
                    </TableCell>
                    <TableCell align="right">
                      <Typography fontWeight={600}>Annual Cost</Typography>
                    </TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  <TableRow>
                    <TableCell>Traditional Manual Billing</TableCell>
                    <TableCell align="right">
                      <Typography fontWeight={600} color="error.main">
                        {costComparison.traditional.cost}
                      </Typography>
                    </TableCell>
                  </TableRow>
                  <TableRow
                    sx={{ bgcolor: alpha(theme.palette.success.main, 0.05) }}
                  >
                    <TableCell>With Viscrow Health</TableCell>
                    <TableCell align="right">
                      <Typography fontWeight={700} color="success.main">
                        {costComparison.viscrow.cost}
                      </Typography>
                    </TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            </TableContainer>
            <Paper
              sx={{
                mt: 3,
                p: 3,
                bgcolor: alpha(theme.palette.success.main, 0.1),
                border: `2px solid ${theme.palette.success.main}`,
              }}
            >
              <Stack
                direction="row"
                justifyContent="space-between"
                alignItems="center"
              >
                <Typography variant="h6" fontWeight={600}>
                  Net Annual Benefit
                </Typography>
                <Typography variant="h4" fontWeight={700} color="success.main">
                  {costComparison.benefit.value}
                </Typography>
              </Stack>
            </Paper>
          </Grid>
          <Grid item xs={12} md={5}>
            <Box
              sx={{
                p: 4,
                bgcolor: alpha(theme.palette.primary.main, 0.02),
                borderRadius: 4,
              }}
            >
              <Typography
                variant="h6"
                fontWeight={600}
                mb={2}
                display="flex"
                alignItems="center"
                gap={1}
              >
                <CalculateIcon color="primary" /> ROI Calculator Inputs
              </Typography>
              <Stack spacing={2}>
                {[
                  "Monthly claim volume",
                  "Average reimbursement per claim",
                  "Current percent reimbursement",
                  "Percent requiring resubmission",
                  "In-house biller salary (optional)",
                ].map((input, index) => (
                  <Box
                    key={index}
                    sx={{ display: "flex", alignItems: "center", gap: 1 }}
                  >
                    <CheckCircleIcon
                      sx={{ color: theme.palette.success.main, fontSize: 18 }}
                    />
                    <Typography variant="body2">{input}</Typography>
                  </Box>
                ))}
              </Stack>
              <Divider sx={{ my: 3 }} />
              <Typography variant="body2" color="text.secondary">
                Platform cost example: <strong>$12,000/year</strong> • 95%
                reimbursement assumption under Viscrow model
              </Typography>
            </Box>
          </Grid>
        </Grid>
      </Container>

      {/* Core Features Section - Enhanced with details */}
      <Box sx={{ bgcolor: "white", py: 10 }}>
        <Container maxWidth="lg">
          <Typography variant="h3" fontWeight={600} textAlign="center" mb={2}>
            Complete End-to-End Automation
          </Typography>
          <Typography
            variant="h6"
            color="text.secondary"
            textAlign="center"
            mb={2}
            maxWidth="md"
            mx="auto"
          >
            Every component of medical billing automation, powered by advanced
            AI
          </Typography>
          <Typography
            variant="body1"
            color="text.secondary"
            textAlign="center"
            mb={8}
            maxWidth="lg"
            mx="auto"
          >
            Our hybrid approach combines LLMs with Retrieval-Augmented
            Generation (RAG) for context and reasoning, alongside a
            deterministic rules engine for payer policies and edits (NCCI,
            LCD/NCD).
          </Typography>
          <Grid container spacing={4}>
            {coreFeatures.map((feature, index) => (
              <Grid item xs={12} md={6} lg={3} key={index}>
                <MotionBox
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.3 }}
                  variants={fadeInUpVariant}
                  custom={index}
                >
                  <Paper
                    elevation={0}
                    sx={{
                      p: 3,
                      height: "100%",
                      border: `2px solid ${feature.highlight ? feature.color : alpha(theme.palette.divider, 0.5)}`,
                      borderRadius: 4,
                      transition: "all 0.3s",
                      position: "relative",
                      overflow: "hidden",
                      background: feature.highlight
                        ? `linear-gradient(135deg, ${alpha(feature.color, 0.05)} 0%, ${alpha(feature.color, 0.02)} 100%)`
                        : theme.palette.background.paper,
                      "&:hover": {
                        borderColor: feature.color,
                        boxShadow: `0 20px 40px ${alpha(feature.color, 0.15)}`,
                        transform: "translateY(-4px)",
                      },
                      ...(feature.highlight && {
                        "&::before": {
                          content: '""',
                          position: "absolute",
                          top: 0,
                          left: 0,
                          right: 0,
                          height: 4,
                          background: feature.gradient,
                        },
                      }),
                    }}
                  >
                    {feature.highlight && (
                      <Box sx={{ position: "absolute", top: 12, right: 12 }}>
                        <Chip
                          icon={<DiamondIcon sx={{ fontSize: 14 }} />}
                          label="FEATURED"
                          size="small"
                          sx={{
                            background: feature.gradient,
                            color: "white",
                            fontWeight: 600,
                            fontSize: "0.7rem",
                          }}
                        />
                      </Box>
                    )}
                    <Box
                      sx={{
                        width: 48,
                        height: 48,
                        borderRadius: 2,
                        background: feature.highlight
                          ? feature.gradient
                          : alpha(feature.color, 0.1),
                        color: feature.highlight ? "white" : feature.color,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        mb: 2,
                      }}
                    >
                      {React.cloneElement(feature.icon, {
                        sx: { fontSize: 24 },
                      })}
                    </Box>
                    <Typography
                      variant="h6"
                      fontWeight={600}
                      sx={{ mb: 1, fontSize: "1.1rem" }}
                    >
                      {feature.title}
                    </Typography>
                    <Typography
                      variant="body2"
                      color="text.secondary"
                      sx={{ mb: 2, lineHeight: 1.5 }}
                    >
                      {feature.description}
                    </Typography>
                    <Typography
                      variant="caption"
                      color="text.secondary"
                      sx={{ display: "block", fontStyle: "italic" }}
                    >
                      {feature.details}
                    </Typography>
                  </Paper>
                </MotionBox>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* ERA Auto-Posting Highlight Section - Enhanced with dashboard metrics */}
      <Box
        sx={{
          py: 12,
          background: `linear-gradient(135deg, ${alpha("#D4AF37", 0.05)} 0%, ${alpha("#E6C547", 0.02)} 100%)`,
          position: "relative",
          overflow: "hidden",
        }}
      >
        <Container maxWidth="lg">
          <Grid container spacing={8} alignItems="center">
            <Grid item xs={12} md={6}>
              <MotionBox
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <Chip
                  icon={<DiamondIcon sx={{ fontSize: 16 }} />}
                  label="PREMIUM FEATURE"
                  sx={{
                    background:
                      "linear-gradient(135deg, #D4AF37 0%, #E6C547 100%)",
                    color: "white",
                    fontWeight: 600,
                    fontSize: "0.875rem",
                    mb: 3,
                  }}
                />
                <Typography variant="h3" fontWeight={700} sx={{ mb: 3 }}>
                  ERA Auto-Posting
                </Typography>
                <Typography
                  variant="h5"
                  color="text.secondary"
                  sx={{ mb: 4, fontWeight: 400 }}
                >
                  The missing piece in most billing platforms — automated
                  payment posting and reconciliation
                </Typography>
                <Stack spacing={3}>
                  {[
                    "Automatic ERA processing and posting",
                    "Real-time payment reconciliation",
                    "Automated adjustment handling",
                    "Instant payment tracking and reporting",
                    "Zero manual intervention required",
                  ].map((feature, index) => (
                    <Box
                      key={index}
                      sx={{ display: "flex", alignItems: "center", gap: 2 }}
                    >
                      <CheckCircleIcon
                        sx={{ color: "#D4AF37", fontSize: 24 }}
                      />
                      <Typography variant="h6" sx={{ fontWeight: 500 }}>
                        {feature}
                      </Typography>
                    </Box>
                  ))}
                </Stack>
              </MotionBox>
            </Grid>
            <Grid item xs={12} md={6}>
              <MotionBox
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
                sx={{
                  p: 4,
                  borderRadius: 4,
                  background: "white",
                  border: `2px solid ${alpha("#D4AF37", 0.2)}`,
                  boxShadow: `0 20px 40px ${alpha("#D4AF37", 0.1)}`,
                }}
              >
                <Typography
                  variant="h6"
                  fontWeight={600}
                  sx={{ mb: 3, color: "#D4AF37" }}
                >
                  ERA Processing Dashboard (Sample)
                </Typography>
                <Grid container spacing={2}>
                  {[
                    {
                      label: "ERAs Processed",
                      value: "1,247",
                      color: "#D4AF37",
                    },
                    {
                      label: "Payments Posted",
                      value: "$2.1M",
                      color: "#059669",
                    },
                    {
                      label: "Auto Reconciliation",
                      value: "99.8%",
                      color: "#0EA5E9",
                    },
                    { label: "Time Saved", value: "156h", color: "#7C3AED" },
                  ].map((stat, index) => (
                    <Grid item xs={6} key={index}>
                      <Box
                        sx={{
                          p: 2,
                          borderRadius: 2,
                          background: alpha(stat.color, 0.05),
                          border: `1px solid ${alpha(stat.color, 0.1)}`,
                        }}
                      >
                        <Typography
                          variant="h6"
                          sx={{ fontWeight: 700, color: stat.color }}
                        >
                          {stat.value}
                        </Typography>
                        <Typography
                          variant="body2"
                          sx={{ color: "text.secondary" }}
                        >
                          {stat.label}
                        </Typography>
                      </Box>
                    </Grid>
                  ))}
                </Grid>
              </MotionBox>
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* Complete Workflow Section - Enhanced with icons */}
      <Container maxWidth="lg" sx={{ py: 10 }}>
        <Typography variant="h3" fontWeight={600} textAlign="center" mb={2}>
          Complete Revenue Cycle Workflow
        </Typography>
        <Typography
          variant="h6"
          color="text.secondary"
          textAlign="center"
          mb={2}
          maxWidth="md"
          mx="auto"
        >
          From clinical notes to paid claims — every step automated with
          intelligent AI
        </Typography>
        <Typography
          variant="body1"
          color="text.secondary"
          textAlign="center"
          mb={8}
          maxWidth="lg"
          mx="auto"
        >
          Our platform handles the entire revenue cycle, from the moment you
          start speaking with a patient to final payment posting.
        </Typography>

        <Grid container spacing={3}>
          {workflowSteps.map((step, index) => (
            <Grid item xs={12} key={index}>
              <MotionBox
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.3 }}
                variants={fadeInUpVariant}
                custom={index}
              >
                <Paper
                  elevation={1}
                  sx={{
                    p: 3,
                    display: "flex",
                    alignItems: "center",
                    gap: 3,
                    transition: "all 0.3s",
                    borderLeft: `6px solid ${step.color}`,
                    "&:hover": {
                      boxShadow: theme.shadows[8],
                      transform: "translateX(8px)",
                      bgcolor: alpha(step.color, 0.02),
                    },
                  }}
                >
                  <Box
                    sx={{
                      width: 50,
                      height: 50,
                      borderRadius: "50%",
                      bgcolor: alpha(step.color, 0.1),
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      flexShrink: 0,
                    }}
                  >
                    {React.cloneElement(step.icon, {
                      sx: { fontSize: 28, color: step.color },
                    })}
                  </Box>
                  <Box flex={1}>
                    <Stack
                      direction="row"
                      alignItems="center"
                      spacing={2}
                      mb={0.5}
                    >
                      <Typography
                        variant="h6"
                        fontWeight={700}
                        sx={{ color: step.color }}
                      >
                        Step {step.step}
                      </Typography>
                      <Typography variant="h6" fontWeight={600}>
                        {step.title}
                      </Typography>
                    </Stack>
                    <Typography variant="body2" color="text.secondary">
                      {step.description}
                    </Typography>
                  </Box>
                </Paper>
              </MotionBox>
            </Grid>
          ))}
        </Grid>
      </Container>

      {/* Implementation Timeline */}
      <Box sx={{ bgcolor: "white", py: 10 }}>
        <Container maxWidth="lg">
          <Typography variant="h3" fontWeight={600} textAlign="center" mb={2}>
            Fast & Seamless Implementation
          </Typography>
          <Typography
            variant="h6"
            color="text.secondary"
            textAlign="center"
            mb={8}
            maxWidth="md"
            mx="auto"
          >
            Go from sign-up to live in just 4 weeks with our proven onboarding
            process
          </Typography>

          <Grid container spacing={3}>
            {[
              {
                week: "Week 1",
                title: "Assessment & Planning",
                description:
                  "Analyze workflows, create implementation roadmap, define success metrics",
                color: "#0EA5E9",
              },
              {
                week: "Week 2",
                title: "Integration & Setup",
                description:
                  "Connect systems, migrate historical data, configure automation rules",
                color: "#7C3AED",
              },
              {
                week: "Week 3",
                title: "Training & Go-Live",
                description:
                  "Staff training, parallel processing for verification, full activation",
                color: "#059669",
              },
              {
                week: "Week 4",
                title: "Optimization & Support",
                description:
                  "Regular optimization reviews, scaling, and 24/7 support",
                color: "#D4AF37",
              },
            ].map((phase, index) => (
              <Grid item xs={12} md={6} lg={3} key={index}>
                <MotionBox
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.3 }}
                  variants={scaleVariant}
                  custom={index}
                >
                  <Card
                    sx={{
                      height: "100%",
                      position: "relative",
                      overflow: "visible",
                    }}
                  >
                    <Box
                      sx={{
                        position: "absolute",
                        top: -20,
                        left: 20,
                        width: 60,
                        height: 60,
                        borderRadius: "50%",
                        background: `linear-gradient(135deg, ${phase.color} 0%, ${alpha(phase.color, 0.7)} 100%)`,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        color: "white",
                        fontWeight: 700,
                        fontSize: "1.2rem",
                        boxShadow: `0 10px 20px ${alpha(phase.color, 0.3)}`,
                      }}
                    >
                      {phase.week.replace("Week ", "").replace("s-", "-")}
                    </Box>
                    <CardContent sx={{ pt: 5, mt: 2 }}>
                      <Typography variant="h6" fontWeight={600} gutterBottom>
                        {phase.title}
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        {phase.description}
                      </Typography>
                    </CardContent>
                  </Card>
                </MotionBox>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* Support & Expertise Section */}
      <Container maxWidth="lg" sx={{ py: 10 }}>
        <Grid container spacing={6} alignItems="center">
          <Grid item xs={12} md={6}>
            <Typography variant="h3" fontWeight={600} mb={3}>
              Human Expertise + AI Power
            </Typography>
            <Typography variant="body1" color="text.secondary" paragraph>
              While our AI handles the heavy lifting, you're never alone. Our
              team of billing experts is here to help with complex cases.
            </Typography>
            <List>
              {[
                "Dedicated account managers for enterprise clients",
                "Expert billing specialists for complex cases and appeals",
                "24/7 support for urgent issues",
                "Regular optimization consultations",
                "Quarterly business reviews with performance insights",
              ].map((item, index) => (
                <ListItem key={index} sx={{ px: 0 }}>
                  <ListItemIcon>
                    <SupportAgentIcon
                      sx={{ color: theme.palette.primary.main }}
                    />
                  </ListItemIcon>
                  <ListItemText primary={item} />
                </ListItem>
              ))}
            </List>
          </Grid>
          <Grid item xs={12} md={6}>
            <Paper
              sx={{
                p: 4,
                bgcolor: alpha(theme.palette.primary.main, 0.02),
                borderRadius: 4,
                border: `1px solid ${alpha(theme.palette.primary.main, 0.1)}`,
              }}
            >
              <Typography
                variant="h6"
                fontWeight={600}
                mb={3}
                display="flex"
                alignItems="center"
                gap={1}
              >
                <VerifiedUserIcon color="primary" /> Why Practices Trust Us
              </Typography>
              <Stack spacing={3}>
                <Box>
                  <Stack direction="row" justifyContent="space-between" mb={1}>
                    <Typography variant="body2">
                      Customer Satisfaction
                    </Typography>
                    <Typography variant="body2" fontWeight={600}>
                      98%
                    </Typography>
                  </Stack>
                  <LinearProgress
                    variant="determinate"
                    value={98}
                    sx={{ height: 8, borderRadius: 4 }}
                  />
                </Box>
                <Box>
                  <Stack direction="row" justifyContent="space-between" mb={1}>
                    <Typography variant="body2">
                      Client Retention Rate
                    </Typography>
                    <Typography variant="body2" fontWeight={600}>
                      96%
                    </Typography>
                  </Stack>
                  <LinearProgress
                    variant="determinate"
                    value={96}
                    sx={{ height: 8, borderRadius: 4 }}
                  />
                </Box>
                <Box>
                  <Stack direction="row" justifyContent="space-between" mb={1}>
                    <Typography variant="body2">
                      Average Time to Value
                    </Typography>
                    <Typography variant="body2" fontWeight={600}>
                      30 Days
                    </Typography>
                  </Stack>
                  <LinearProgress
                    variant="determinate"
                    value={100}
                    sx={{ height: 8, borderRadius: 4 }}
                  />
                </Box>
              </Stack>
            </Paper>
          </Grid>
        </Grid>
      </Container>

      {/* Security & Compliance Section - Enhanced */}
      <Box sx={{ bgcolor: "#f9fafb", py: 10 }}>
        <Container maxWidth="lg">
          <Grid container spacing={6} alignItems="center">
            <Grid item xs={12} md={6}>
              <Typography variant="h3" fontWeight={600} mb={3}>
                Enterprise-Grade Security & Compliance
              </Typography>
              <Typography variant="body1" color="text.secondary" paragraph>
                Your data is protected by the highest standards of security,
                privacy, and encryption, ensuring complete confidentiality and
                compliance.
              </Typography>
              <List>
                {securityFeatures.map((item, index) => (
                  <ListItem key={index} sx={{ px: 0 }}>
                    <ListItemIcon>
                      <SecurityIcon
                        sx={{ color: theme.palette.success.main }}
                      />
                    </ListItemIcon>
                    <ListItemText primary={item} />
                  </ListItem>
                ))}
              </List>
            </Grid>
            <Grid item xs={12} md={6}>
              <Box
                sx={{
                  bgcolor: "white",
                  p: 4,
                  borderRadius: 4,
                  boxShadow: theme.shadows[10],
                  border: `1px solid ${alpha(theme.palette.primary.main, 0.1)}`,
                }}
              >
                <Stack spacing={4}>
                  <Box>
                    <Typography
                      variant="h5"
                      fontWeight={600}
                      mb={2}
                      color="primary.main"
                    >
                      Compliance Certifications
                    </Typography>
                    <Stack direction="row" spacing={2} flexWrap="wrap" gap={1}>
                      <Chip
                        label="HIPAA"
                        icon={<VerifiedUserIcon />}
                        sx={{
                          bgcolor: alpha(theme.palette.success.main, 0.1),
                          color: theme.palette.success.main,
                          fontWeight: 600,
                          border: `1px solid ${alpha(theme.palette.success.main, 0.3)}`,
                        }}
                      />
                      <Chip
                        label="SOC 2 Type II"
                        icon={<CloudDoneIcon />}
                        sx={{
                          bgcolor: alpha(theme.palette.info.main, 0.1),
                          color: theme.palette.info.main,
                          fontWeight: 600,
                          border: `1px solid ${alpha(theme.palette.info.main, 0.3)}`,
                        }}
                      />
                      <Chip
                        label="HITECH"
                        icon={<SecurityIcon />}
                        sx={{
                          bgcolor: alpha(theme.palette.warning.main, 0.1),
                          color: theme.palette.warning.main,
                          fontWeight: 600,
                          border: `1px solid ${alpha(theme.palette.warning.main, 0.3)}`,
                        }}
                      />
                    </Stack>
                  </Box>
                  <Divider />
                  <Box>
                    <Typography
                      variant="h5"
                      fontWeight={600}
                      mb={2}
                      color="primary.main"
                    >
                      Data Protection
                    </Typography>
                    <Stack spacing={2}>
                      <Box
                        sx={{ display: "flex", alignItems: "center", gap: 2 }}
                      >
                        <Box
                          sx={{
                            width: 40,
                            height: 40,
                            borderRadius: "50%",
                            bgcolor: alpha("#0EA5E9", 0.1),
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                          }}
                        >
                          <SecurityIcon sx={{ color: "#0EA5E9" }} />
                        </Box>
                        <Box>
                          <Typography variant="subtitle2" fontWeight={600}>
                            AES-256 Encryption
                          </Typography>
                          <Typography variant="caption" color="text.secondary">
                            Data encrypted at rest and in transit
                          </Typography>
                        </Box>
                      </Box>
                      <Box
                        sx={{ display: "flex", alignItems: "center", gap: 2 }}
                      >
                        <Box
                          sx={{
                            width: 40,
                            height: 40,
                            borderRadius: "50%",
                            bgcolor: alpha("#D4AF37", 0.1),
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                          }}
                        >
                          <CloudDoneIcon sx={{ color: "#D4AF37" }} />
                        </Box>
                        <Box>
                          <Typography variant="subtitle2" fontWeight={600}>
                            Automatic Audio Deletion
                          </Typography>
                          <Typography variant="caption" color="text.secondary">
                            Recordings permanently deleted after transcription
                          </Typography>
                        </Box>
                      </Box>
                    </Stack>
                  </Box>
                </Stack>
              </Box>
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* Important Disclaimers */}
      <Container maxWidth="lg" sx={{ py: 6 }}>
        <Paper
          sx={{
            p: 4,
            bgcolor: alpha(theme.palette.warning.main, 0.02),
            border: `1px solid ${alpha(theme.palette.warning.main, 0.2)}`,
          }}
        >
          <Typography
            variant="subtitle1"
            fontWeight={600}
            color="warning.main"
            gutterBottom
            display="flex"
            alignItems="center"
            gap={1}
          >
            <GavelIcon /> Important Notice & Disclaimer
          </Typography>
          <Typography variant="body2" color="text.secondary" paragraph>
            All outputs from our platform — including suggested codes,
            charge-capture data, and reimbursement estimates — are informational
            and non-binding. They are designed to assist, not replace,
            professional judgment.
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Clinicians and billing staff retain full responsibility for:
          </Typography>
          <Grid container spacing={2} sx={{ mt: 1 }}>
            {[
              "Final code selection and modifier usage",
              "Medical necessity documentation",
              "Compliance with payer policies",
              "Defense during audits",
              "Final claim submission accuracy",
            ].map((item, index) => (
              <Grid item xs={12} sm={6} md={4} key={index}>
                <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                  <CheckCircleIcon
                    sx={{ color: theme.palette.warning.main, fontSize: 16 }}
                  />
                  <Typography variant="caption">{item}</Typography>
                </Box>
              </Grid>
            ))}
          </Grid>
        </Paper>
      </Container>

      {/* Enhanced CTA Section */}
      <Box
        sx={{
          background: `linear-gradient(135deg, ${theme.palette.primary.dark} 0%, ${theme.palette.primary.main} 100%)`,
          color: "white",
          py: 12,
          position: "relative",
          overflow: "hidden",
        }}
      >
        <Container maxWidth="md">
          <MotionBox
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={scaleVariant}
            textAlign="center"
          >
            <Typography variant="h2" fontWeight={700} mb={3}>
              Ready to Transform Your Revenue Cycle?
            </Typography>
            <Typography variant="h5" mb={4} sx={{ opacity: 0.95 }}>
              Join hundreds of practices saving time and increasing revenue with
              Viscrow Health
            </Typography>
            <Grid container spacing={3} justifyContent="center" sx={{ mb: 5 }}>
              <Grid item xs={6} sm={3}>
                <Box>
                  <Typography variant="h4" fontWeight={700}>
                    90%
                  </Typography>
                  <Typography variant="body2" sx={{ opacity: 0.9 }}>
                    Less Documentation Time
                  </Typography>
                </Box>
              </Grid>
              <Grid item xs={6} sm={3}>
                <Box>
                  <Typography variant="h4" fontWeight={700}>
                    96%
                  </Typography>
                  <Typography variant="body2" sx={{ opacity: 0.9 }}>
                    Clean Claim Rate
                  </Typography>
                </Box>
              </Grid>
              <Grid item xs={6} sm={3}>
                <Box>
                  <Typography variant="h4" fontWeight={700}>
                    40%
                  </Typography>
                  <Typography variant="body2" sx={{ opacity: 0.9 }}>
                    Fewer Denials
                  </Typography>
                </Box>
              </Grid>
              <Grid item xs={6} sm={3}>
                <Box>
                  <Typography variant="h4" fontWeight={700}>
                    $240k
                  </Typography>
                  <Typography variant="body2" sx={{ opacity: 0.9 }}>
                    Avg Revenue Recovery
                  </Typography>
                </Box>
              </Grid>
            </Grid>
            <Stack
              direction={{ xs: "column", sm: "row" }}
              spacing={3}
              justifyContent="center"
            >
              <Button
                variant="contained"
                size="large"
                onClick={handleContactNavigation}
                sx={{
                  bgcolor: "white",
                  color: theme.palette.primary.main,
                  px: 6,
                  py: 2,
                  fontSize: "1.2rem",
                  "&:hover": { bgcolor: alpha("#fff", 0.9) },
                }}
              >
                Schedule a Demo
              </Button>
              <Button
                variant="outlined"
                size="large"
                onClick={handleContactNavigation}
                sx={{
                  borderColor: "white",
                  color: "white",
                  px: 6,
                  py: 2,
                  fontSize: "1.2rem",
                  "&:hover": {
                    borderColor: "white",
                    bgcolor: alpha("#fff", 0.1),
                  },
                }}
              >
                Contact Sales
              </Button>
            </Stack>
            <Box sx={{ mt: 4 }}>
              <Chip
                label="✓ No credit card required"
                sx={{ bgcolor: alpha("#fff", 0.2), color: "white", mr: 1 }}
              />
              <Chip
                label="✓ 30-day free trial"
                sx={{ bgcolor: alpha("#fff", 0.2), color: "white", mr: 1 }}
              />
              <Chip
                label="✓ Cancel anytime"
                sx={{ bgcolor: alpha("#fff", 0.2), color: "white" }}
              />
            </Box>
          </MotionBox>
        </Container>
      </Box>
    </Box>
  );
};

export default MedicalBillingSolutions;

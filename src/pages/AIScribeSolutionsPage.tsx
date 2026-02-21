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
} from "@mui/material";
import { alpha } from "@mui/material/styles";
import { motion } from "framer-motion";
import { NavLink } from "react-router-dom";
import CallToAction from "../components/CallToAction";

// Icons
import MicIcon from "@mui/icons-material/Mic";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import SecurityIcon from "@mui/icons-material/Security";
import SpeedIcon from "@mui/icons-material/Speed";
import InsightsIcon from "@mui/icons-material/Insights";
import IntegrationInstructionsIcon from "@mui/icons-material/IntegrationInstructions";
import VerifiedUserIcon from "@mui/icons-material/VerifiedUser";
import CloudDoneIcon from "@mui/icons-material/CloudDone";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import AttachMoneyIcon from "@mui/icons-material/AttachMoney";
import TrendingUpIcon from "@mui/icons-material/TrendingUp";
import DescriptionIcon from "@mui/icons-material/Description";
import FormatQuoteIcon from "@mui/icons-material/FormatQuote";
import LocalHospitalIcon from "@mui/icons-material/LocalHospital";
import FamilyRestroomIcon from "@mui/icons-material/FamilyRestroom";
import ChildCareIcon from "@mui/icons-material/ChildCare";
import ScienceIcon from "@mui/icons-material/Science";
import AutoAwesomeIcon from "@mui/icons-material/AutoAwesome";
import HeadsetMicIcon from "@mui/icons-material/HeadsetMic";

const MotionBox = motion(Box);
const MotionCard = motion(Card);

// Animation variants
const fadeInUpVariant = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: "easeOut",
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
      ease: "easeOut",
    },
  },
};

const AIScribeSolutionsPage = () => {
  const theme = useTheme();

  // Key metrics from the content
  const keyMetrics = [
    {
      value: "90%",
      label: "Less Time",
      icon: <AccessTimeIcon />,
      color: "#0EA5E9",
      description: "In documentation time",
    },
    {
      value: "750",
      label: "Hours Saved Per Year",
      icon: <SpeedIcon />,
      color: "#059669",
      description: "Per provider annually",
    },
    {
      value: "$40K",
      label: "Annual Savings",
      icon: <AttachMoneyIcon />,
      color: "#D4AF37",
      description: "Average practice savings",
    },
    {
      value: "$120K",
      label: "Increased Revenue",
      icon: <TrendingUpIcon />,
      color: "#7C3AED",
      description: "Additional annual revenue",
    },
  ];

  // Core features
  const coreFeatures = [
    {
      icon: <MicIcon />,
      title: "Real-time Transcription",
      description:
        "Industry-leading accuracy in converting medical conversations into structured clinical notes with specialized medical terminology.",
      color: "#0EA5E9",
    },
    {
      icon: <DescriptionIcon />,
      title: "Customizable Templates",
      description:
        "Specialty-specific templates that adapt to your workflow and documentation preferences.",
      color: "#7C3AED",
    },
    {
      icon: <AutoAwesomeIcon />,
      title: "Smart Treatment Plans",
      description:
        "AI-powered suggestions for treatment plans and post-session notes to speed up documentation.",
      color: "#059669",
    },
    {
      icon: <HeadsetMicIcon />,
      title: "Post-Session Suggestions",
      description:
        "Intelligent recommendations to enhance and complete your clinical notes.",
      color: "#D4AF37",
    },
  ];

  // Security features
  const securityFeatures = [
    {
      icon: <VerifiedUserIcon />,
      title: "HIPAA Compliant",
      description:
        "Fully compliant to ensure your clients' health information remains protected and confidential.",
      color: "#0EA5E9",
    },
    {
      icon: <SecurityIcon />,
      title: "Advanced Data Encryption",
      description:
        "All data is secured using AES-256 encryption during transmission and at rest.",
      color: "#059669",
    },
    {
      icon: <CloudDoneIcon />,
      title: "Automatic Audio Deletion",
      description:
        "Audio recordings are permanently deleted after transcription, ensuring recordings are never accessible.",
      color: "#D4AF37",
    },
  ];

  // Specialties supported
  const specialties = [
    { name: "Family Medicine", icon: <FamilyRestroomIcon />, color: "#0EA5E9" },
    { name: "Pediatrics", icon: <ChildCareIcon />, color: "#059669" },
    { name: "Nephrology", icon: <ScienceIcon />, color: "#7C3AED" },
    {
      name: "Internal Medicine",
      icon: <LocalHospitalIcon />,
      color: "#D4AF37",
    },
    { name: "Cardiology", icon: <LocalHospitalIcon />, color: "#DC2626" },
    { name: "Dermatology", icon: <LocalHospitalIcon />, color: "#F59E0B" },
  ];

  // Testimonials
  const testimonials = [
    {
      quote:
        "Viscrow Scribe has transformed how I practice medicine. I'm now spending more time with patients and less time on paperwork.",
      author: "Dr. Sarah Chen",
      specialty: "Family Medicine",
      rating: 5,
    },
    {
      quote:
        "The accuracy of medical terminology recognition is impressive. It understands complex clinical conversations flawlessly.",
      author: "Dr. Michael Rodriguez",
      specialty: "Cardiology",
      rating: 5,
    },
    {
      quote:
        "I've saved countless hours on documentation. The customizable templates are a game-changer for my pediatric practice.",
      author: "Dr. Emily Thompson",
      specialty: "Pediatrics",
      rating: 5,
    },
  ];

  return (
    <Box
      sx={{
        backgroundColor: "#f5f7fa",
        minHeight: "100vh",
      }}
    >
      {/* Hero Section - Full width content */}
      <Box
        sx={{
          background: `linear-gradient(135deg, ${theme.palette.primary.dark} 0%, ${theme.palette.primary.main} 100%)`,
          color: "white",
          py: { xs: 8, md: 16 },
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
                sx={{ textAlign: "center", maxWidth: 800, mx: "auto" }}
              >
                <Typography
                  variant="h2"
                  fontWeight={700}
                  mb={2}
                  sx={{ fontSize: { xs: "2.5rem", md: "3.5rem" } }}
                >
                  The Easiest Way to Write Clinical Notes
                </Typography>
                <Typography variant="h5" mb={3} sx={{ opacity: 0.95 }}>
                  Automate your clinical notes, record patient conversations
                  with high accuracy using Viscrow Scribe. Regain your lost
                  time.
                </Typography>
                <Stack
                  direction={{ xs: "column", sm: "row" }}
                  spacing={2}
                  mb={4}
                  justifyContent="center"
                >
                  <Button
                    size="large"
                    component="a"
                    href={`${import.meta.env.VITE_APP_URL}/register`}
                    variant="contained"
                    target="_blank"
                    rel="noopener noreferrer"
                    sx={{
                      bgcolor: "white",
                      color: theme.palette.primary.main,
                      px: 4,
                      "&:hover": { bgcolor: alpha("#fff", 0.9) },
                    }}
                  >
                    Try For Free
                  </Button>
                  <Button
                    variant="outlined"
                    size="large"
                    component={NavLink}
                    to="/contact"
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
                    Book a Demo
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
                    label="AES-256 Encryption"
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

      {/* Key Metrics Section */}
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
            Save Time and Money with AI
          </Typography>
          <Typography
            variant="h6"
            color="text.secondary"
            maxWidth="md"
            mx="auto"
          >
            Real results from practices using Viscrow Scribe
          </Typography>
        </MotionBox>

        <Grid container spacing={4}>
          {keyMetrics.map((metric, index) => (
            <Grid item xs={12} sm={6} md={3} key={index}>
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
                    "&:hover": { transform: "translateY(-8px)" },
                  }}
                >
                  <Box
                    sx={{
                      width: 64,
                      height: 64,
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
                      sx: { fontSize: 32, color: metric.color },
                    })}
                  </Box>
                  <Typography
                    variant="h3"
                    fontWeight={700}
                    sx={{ color: metric.color, mb: 1 }}
                  >
                    {metric.value}
                  </Typography>
                  <Typography variant="h6" fontWeight={600} gutterBottom>
                    {metric.label}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {metric.description}
                  </Typography>
                </Paper>
              </MotionBox>
            </Grid>
          ))}
        </Grid>
      </Container>

      {/* Core Features Section */}
      <Box sx={{ bgcolor: "white", py: 10 }}>
        <Container maxWidth="lg">
          <Typography variant="h3" fontWeight={600} textAlign="center" mb={2}>
            Powerful Features for Seamless Documentation
          </Typography>
          <Typography
            variant="h6"
            color="text.secondary"
            textAlign="center"
            mb={8}
            maxWidth="md"
            mx="auto"
          >
            Everything you need to automate clinical notes and focus on patient
            care
          </Typography>

          <Grid container spacing={4}>
            {coreFeatures.map((feature, index) => (
              <Grid item xs={12} md={6} key={index}>
                <MotionBox
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.3 }}
                  variants={fadeInUpVariant}
                  custom={index}
                >
                  <Paper
                    elevation={2}
                    sx={{
                      p: 4,
                      height: "100%",
                      borderRadius: 4,
                      transition: "all 0.3s",
                      "&:hover": {
                        boxShadow: theme.shadows[8],
                        transform: "translateY(-4px)",
                      },
                    }}
                  >
                    <Box sx={{ display: "flex", gap: 3 }}>
                      <Box
                        sx={{
                          width: 56,
                          height: 56,
                          borderRadius: 2,
                          bgcolor: alpha(feature.color, 0.1),
                          color: feature.color,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          flexShrink: 0,
                        }}
                      >
                        {React.cloneElement(feature.icon, {
                          sx: { fontSize: 28 },
                        })}
                      </Box>
                      <Box>
                        <Typography variant="h5" fontWeight={600} gutterBottom>
                          {feature.title}
                        </Typography>
                        <Typography variant="body1" color="text.secondary">
                          {feature.description}
                        </Typography>
                      </Box>
                    </Box>
                  </Paper>
                </MotionBox>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* How It Works Section */}
      <Container maxWidth="lg" sx={{ py: 10 }}>
        <Typography variant="h3" fontWeight={600} textAlign="center" mb={2}>
          How Viscrow Scribe Works
        </Typography>
        <Typography
          variant="h6"
          color="text.secondary"
          textAlign="center"
          mb={8}
          maxWidth="md"
          mx="auto"
        >
          Three simple steps to transform your documentation workflow
        </Typography>

        <Grid container spacing={4}>
          {[
            {
              step: "01",
              title: "Record",
              description:
                "Simply have your natural conversation with the patient. Viscrow Scribe captures everything in real-time.",
              icon: <MicIcon />,
              color: "#0EA5E9",
            },
            {
              step: "02",
              title: "Transcribe",
              description:
                "Our AI converts the conversation into structured clinical notes with industry-leading accuracy.",
              icon: <DescriptionIcon />,
              color: "#7C3AED",
            },
            {
              step: "03",
              title: "Review & Finalize",
              description:
                "Review the auto-generated notes, make any adjustments, and finalize in seconds.",
              icon: <CheckCircleIcon />,
              color: "#059669",
            },
          ].map((step, index) => (
            <Grid item xs={12} md={4} key={index}>
              <MotionBox
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.3 }}
                variants={fadeInUpVariant}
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
                      background: `linear-gradient(135deg, ${step.color} 0%, ${alpha(step.color, 0.7)} 100%)`,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      color: "white",
                      fontWeight: 700,
                      fontSize: "1.2rem",
                      boxShadow: `0 10px 20px ${alpha(step.color, 0.3)}`,
                    }}
                  >
                    {step.step}
                  </Box>
                  <CardContent sx={{ pt: 5, mt: 2, textAlign: "center" }}>
                    <Box
                      sx={{
                        width: 80,
                        height: 80,
                        borderRadius: "50%",
                        bgcolor: alpha(step.color, 0.1),
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        mx: "auto",
                        mb: 3,
                      }}
                    >
                      {React.cloneElement(step.icon, {
                        sx: { fontSize: 40, color: step.color },
                      })}
                    </Box>
                    <Typography variant="h5" fontWeight={600} gutterBottom>
                      {step.title}
                    </Typography>
                    <Typography variant="body1" color="text.secondary">
                      {step.description}
                    </Typography>
                  </CardContent>
                </Card>
              </MotionBox>
            </Grid>
          ))}
        </Grid>
      </Container>

      {/* Specialties Section */}
      <Box sx={{ bgcolor: "white", py: 10 }}>
        <Container maxWidth="lg">
          <Typography variant="h3" fontWeight={600} textAlign="center" mb={2}>
            Built for Every Specialty
          </Typography>
          <Typography
            variant="h6"
            color="text.secondary"
            textAlign="center"
            mb={8}
            maxWidth="md"
            mx="auto"
          >
            Specialty-specific templates that adapt to your workflow and
            documentation preferences
          </Typography>

          <Grid container spacing={3} justifyContent="center">
            {specialties.map((specialty, index) => (
              <Grid item xs={6} sm={4} md={2} key={index}>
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
                      transition: "all 0.3s",
                      "&:hover": {
                        transform: "translateY(-4px)",
                        boxShadow: theme.shadows[4],
                        borderColor: specialty.color,
                      },
                    }}
                  >
                    <Box
                      sx={{
                        width: 48,
                        height: 48,
                        borderRadius: "50%",
                        bgcolor: alpha(specialty.color, 0.1),
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        mx: "auto",
                        mb: 2,
                      }}
                    >
                      {React.cloneElement(specialty.icon, {
                        sx: { fontSize: 24, color: specialty.color },
                      })}
                    </Box>
                    <Typography variant="body2" fontWeight={600}>
                      {specialty.name}
                    </Typography>
                  </Paper>
                </MotionBox>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* Security Section */}
      <Container maxWidth="lg" sx={{ py: 10 }}>
        <Typography variant="h3" fontWeight={600} textAlign="center" mb={2}>
          Enterprise-Grade Security & Privacy
        </Typography>
        <Typography
          variant="h6"
          color="text.secondary"
          textAlign="center"
          mb={8}
          maxWidth="md"
          mx="auto"
        >
          Your data is protected by the highest standards of security, privacy,
          and encryption
        </Typography>

        <Grid container spacing={4}>
          {securityFeatures.map((feature, index) => (
            <Grid item xs={12} md={4} key={index}>
              <MotionBox
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.3 }}
                variants={fadeInUpVariant}
                custom={index}
              >
                <Paper
                  sx={{
                    p: 4,
                    height: "100%",
                    textAlign: "center",
                    borderRadius: 4,
                    transition: "transform 0.3s",
                    "&:hover": { transform: "translateY(-8px)" },
                  }}
                >
                  <Box
                    sx={{
                      width: 72,
                      height: 72,
                      borderRadius: "50%",
                      bgcolor: alpha(feature.color, 0.1),
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      mx: "auto",
                      mb: 3,
                    }}
                  >
                    {React.cloneElement(feature.icon, {
                      sx: { fontSize: 36, color: feature.color },
                    })}
                  </Box>
                  <Typography variant="h5" fontWeight={600} gutterBottom>
                    {feature.title}
                  </Typography>
                  <Typography variant="body1" color="text.secondary">
                    {feature.description}
                  </Typography>
                </Paper>
              </MotionBox>
            </Grid>
          ))}
        </Grid>
      </Container>

      {/* Testimonials Section */}
      <Box sx={{ bgcolor: "#f9fafb", py: 10 }}>
        <Container maxWidth="lg">
          <Typography variant="h3" fontWeight={600} textAlign="center" mb={2}>
            What Providers Are Saying
          </Typography>
          <Typography
            variant="h6"
            color="text.secondary"
            textAlign="center"
            mb={8}
            maxWidth="md"
            mx="auto"
          >
            Join hundreds of satisfied clinicians who've transformed their
            documentation workflow
          </Typography>

          <Grid container spacing={4}>
            {testimonials.map((testimonial, index) => (
              <Grid item xs={12} md={4} key={index}>
                <MotionBox
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.3 }}
                  variants={fadeInUpVariant}
                  custom={index}
                >
                  <Card sx={{ height: "100%" }}>
                    <CardContent sx={{ p: 4 }}>
                      <Box sx={{ mb: 2 }}>
                        <FormatQuoteIcon
                          sx={{
                            fontSize: 40,
                            color: alpha(theme.palette.primary.main, 0.3),
                          }}
                        />
                      </Box>
                      <Typography
                        variant="body1"
                        paragraph
                        sx={{ fontStyle: "italic", minHeight: 80 }}
                      >
                        "{testimonial.quote}"
                      </Typography>
                      <Stack direction="row" spacing={1} sx={{ mb: 2 }}>
                        {[...Array(testimonial.rating)].map((_, i) => (
                          <Box key={i} sx={{ color: "#FFB800" }}>
                            ★
                          </Box>
                        ))}
                      </Stack>
                      <Divider sx={{ my: 2 }} />
                      <Box>
                        <Typography variant="subtitle1" fontWeight={600}>
                          {testimonial.author}
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          {testimonial.specialty}
                        </Typography>
                      </Box>
                    </CardContent>
                  </Card>
                </MotionBox>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* Why Choose Viscrow Section */}
      <Container maxWidth="lg" sx={{ py: 10 }}>
        <Grid container spacing={6} alignItems="center">
          <Grid item xs={12} md={6}>
            <Typography variant="h3" fontWeight={600} mb={3}>
              Why Healthcare Providers Choose Viscrow
            </Typography>
            <List>
              {[
                {
                  title: "AI Excellence",
                  description:
                    "Powered by cutting-edge natural language processing tailored to medical terminology.",
                  color: "#0EA5E9",
                },
                {
                  title: "Medical Expertise",
                  description:
                    "Built in collaboration with practicing physicians, ensuring practical, real-world applicability.",
                  color: "#059669",
                },
                {
                  title: "Security First",
                  description:
                    "HIPAA-compliant infrastructure and enterprise-grade security protect sensitive data with confidence.",
                  color: "#7C3AED",
                },
                {
                  title: "Proven Results",
                  description:
                    "Clients report an average of 90% less time spent on documentation, allowing them to prioritize patient care.",
                  color: "#D4AF37",
                },
              ].map((item, index) => (
                <ListItem key={index} sx={{ px: 0, alignItems: "flex-start" }}>
                  <ListItemIcon sx={{ mt: 1 }}>
                    <CheckCircleIcon sx={{ color: item.color }} />
                  </ListItemIcon>
                  <ListItemText
                    primary={
                      <Typography variant="h6" fontWeight={600}>
                        {item.title}
                      </Typography>
                    }
                    secondary={
                      <Typography variant="body1" color="text.secondary">
                        {item.description}
                      </Typography>
                    }
                  />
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
                variant="h5"
                fontWeight={600}
                mb={3}
                color="primary.main"
              >
                Our Mission & Vision
              </Typography>
              <Typography variant="body1" paragraph>
                <strong>Our Mission:</strong> At Viscrow Health, our mission is
                to revolutionize healthcare documentation by harnessing the
                power of cutting-edge AI technology. We aim to empower
                healthcare providers to focus on delivering exceptional patient
                care by reducing administrative burdens.
              </Typography>
              <Typography variant="body1" paragraph>
                <strong>Our Vision:</strong> We aspire to set the global
                standard for AI-powered medical documentation, alleviating
                physician burnout and enhancing healthcare delivery worldwide.
              </Typography>
              <Divider sx={{ my: 3 }} />
              <Typography variant="body2" color="text.secondary">
                Founded in 2024 by a team of healthcare professionals and AI
                innovators with a shared vision: to address the inefficiencies
                of medical documentation.
              </Typography>
            </Paper>
          </Grid>
        </Grid>
      </Container>

      {/* Important Disclaimers */}
      <Container maxWidth="lg" sx={{ pb: 6 }}>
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
            <VerifiedUserIcon /> Important Notice
          </Typography>
          <Typography variant="body2" color="text.secondary">
            All outputs from our platform are informational and designed to
            assist, not replace, professional judgment. Clinicians retain full
            responsibility for final clinical notes, medical necessity
            documentation, and compliance with all applicable regulations.
          </Typography>
        </Paper>
      </Container>

      {/* CTA Section */}
      <CallToAction />
    </Box>
  );
};

export default AIScribeSolutionsPage;

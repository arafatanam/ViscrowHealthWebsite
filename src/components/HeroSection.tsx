import {
  Box,
  Typography,
  Button,
  Container,
  Grid,
  Chip,
  Stack,
  Card,
  CardContent,
  useTheme,
  alpha,
} from "@mui/material";
import { NavLink } from "react-router-dom";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

import TrendingUpIcon from "@mui/icons-material/TrendingUp";
import SecurityIcon from "@mui/icons-material/Security";
import AutoGraphIcon from "@mui/icons-material/AutoGraph";
import IntegrationInstructionsIcon from "@mui/icons-material/IntegrationInstructions";
import FlashOnIcon from "@mui/icons-material/FlashOn";

import OrbitShowcase from "../components/OrbitShowcase";

const MotionBox = motion(Box);
const MotionCard = motion(Card);
const MotionTypography = motion(Typography);

const HeroSection = () => {
  const theme = useTheme();

  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const titleOpacity = useTransform(scrollYProgress, [0.05, 0.13], [0, 1]);
  const titleY = useTransform(scrollYProgress, [0.05, 0.13], [40, 0]);

  const subOpacity = useTransform(scrollYProgress, [0.12, 0.18], [0, 1]);
  const subY = useTransform(scrollYProgress, [0.12, 0.18], [40, 0]);

  const buttonOpacity = useTransform(scrollYProgress, [0.17, 0.24], [0, 1]);
  const buttonY = useTransform(scrollYProgress, [0.17, 0.24], [40, 0]);

  const orbitOpacity = useTransform(scrollYProgress, [0.2, 0.3], [0, 1]);
  const orbitY = useTransform(scrollYProgress, [0.2, 0.3], [40, 0]);

  return (
    <Box
      ref={sectionRef}
      sx={{
        position: "relative",
        pt: { xs: 10, md: 15 },
        pb: { xs: 8, md: 12 },
        overflow: "hidden",
        background: `
          radial-gradient(circle at 20% 15%, ${alpha(theme.palette.primary.main, 0.1)}, transparent 42%),
          radial-gradient(circle at 80% 70%, ${alpha(theme.palette.info.main, 0.1)}, transparent 46%),
          linear-gradient(135deg, #eaf7ff 0%, #f5fbff 45%, #fff5ec 100%)
        `,
        minHeight: "90vh",
        display: "flex",
        alignItems: "flex-start",
      }}
    >
      {/* Background Elements */}
      <MotionBox
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 2 }}
        sx={{
          position: "absolute",
          top: "-200px",
          left: "-200px",
          width: "800px",
          height: "800px",
          background: `
            radial-gradient(circle at center, 
              ${alpha(theme.palette.primary.main, 0.14)} 0%, 
              ${alpha(theme.palette.secondary.main, 0.06)} 50%,
              transparent 70%
            )
          `,
          filter: "blur(90px)",
          animation: "float1 20s ease-in-out infinite",
          zIndex: 0,
        }}
      />
      <MotionBox
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 2, delay: 0.5 }}
        sx={{
          position: "absolute",
          bottom: "-200px",
          right: "-200px",
          width: "700px",
          height: "700px",
          background: `
            radial-gradient(circle at center, 
              ${alpha(theme.palette.secondary.main, 0.08)} 0%, 
              ${alpha(theme.palette.info.main, 0.06)} 50%,
              transparent 70%
            )
          `,
          filter: "blur(100px)",
          animation: "float2 25s ease-in-out infinite",
          zIndex: 0,
        }}
      />

      <Container
        maxWidth={false}
        sx={{
          position: "relative",
          zIndex: 1,
          maxWidth: "88%",
          px: { xs: 2, md: 4 },
        }}
      >
        <Grid
          container
          spacing={{ xs: 4, md: 6 }}
          alignItems={{ xs: "center", md: "flex-start" }}
        >
          {/* LEFT */}
          <Grid item xs={12} md={6} sx={{ pr: { md: 1 } }}>
            <motion.div style={{ opacity: titleOpacity, y: titleY }}>
              <Box sx={{ mb: 2 }}>
                <Chip
                  label="Built for Independent Outpatient Clinics"
                  sx={{
                    background: `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.primary.light} 100%)`,
                    color: "white",
                    fontWeight: 600,
                    fontSize: "0.95rem",
                    px: 1.5,
                    py: 1,
                    height: "auto",
                  }}
                />
              </Box>

              <Typography
                component="h1"
                variant="h1"
                sx={{
                  mb: 2.5,
                  color: theme.palette.text.primary,
                }}
              >
                End-to-End{" "}
                <Box
                  component="span"
                  sx={{
                    position: "relative",
                    display: "inline-block",
                    px: 0.2,
                    zIndex: 0,
                    "&::after": {
                      content: '""',
                      position: "absolute",
                      left: 0,
                      right: 0,
                      bottom: "0.08em",
                      height: "0.28em",
                      borderRadius: 999,
                      background: `linear-gradient(90deg, ${alpha(theme.palette.primary.main, 0.25)}, ${alpha(theme.palette.primary.light, 0.22)})`,
                      zIndex: -1,
                    },
                  }}
                >
                  AI Revenue Cycle
                </Box>{" "}
                Automation
              </Typography>
            </motion.div>

            <motion.div style={{ opacity: subOpacity, y: subY }}>
              <Typography
                variant="h5"
                sx={{
                  mb: 2,
                  maxWidth: 650,
                  color: theme.palette.text.secondary,
                  fontWeight: 400,
                  lineHeight: 1.7,
                  fontSize: { xs: "1.1rem", md: "1.35rem" },
                }}
              >
                From clinical notes to paid claims, we take care of it all while
                you focus on your patients. Higher clean-claim rates, fewer
                denials, and less time spent on billing.
              </Typography>

              <Typography
                variant="body1"
                sx={{
                  mb: 4.5,
                  maxWidth: 600,
                  color: theme.palette.text.secondary,
                  fontWeight: 400,
                  lineHeight: 1.6,
                  fontSize: "1rem",
                }}
              >
                Optimized for Primary Care practices.
              </Typography>
            </motion.div>

            <motion.div style={{ opacity: buttonOpacity, y: buttonY }}>
              <Stack
                direction={{ xs: "column", sm: "row" }}
                spacing={{ xs: 2, sm: 1.75 }}
                sx={{ mb: 4 }}
              >
                <Button
                  size="large"
                  variant="contained"
                  component={NavLink}
                  to="/contact"
                  sx={{
                    borderRadius: 3,
                    px: 4,
                    py: 1.5,
                    fontSize: "1.1rem",
                    fontWeight: 600,
                    background: `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.primary.light} 100%)`,
                    boxShadow: `0 8px 32px ${alpha(theme.palette.primary.main, 0.3)}`,
                    transition: "all 0.3s ease",
                    "&:hover": {
                      transform: "translateY(-2px)",
                      boxShadow: `0 12px 40px ${alpha(theme.palette.primary.main, 0.4)}`,
                    },
                  }}
                >
                  Book a Demo
                </Button>

                <Button
                  size="large"
                  variant="outlined"
                  component={NavLink}
                  to="/roi-calculator"
                  sx={{
                    borderRadius: 3,
                    px: 4,
                    py: 1.5,
                    fontSize: "1.1rem",
                    fontWeight: 600,
                    borderWidth: 1,
                    borderColor: theme.palette.primary.main,
                    boxShadow: "0 4px 12px rgba(0, 0, 0, 0.18)",
                    color: theme.palette.primary.main,
                    transition: "all 0.3s ease",
                    "&:hover": {
                      backgroundColor: "rgba(255,255,255,0.95)",
                      transform: "translateY(-2px)",
                      boxShadow: "0 6px 18px rgba(0, 0, 0, 0.12)",
                    },
                  }}
                >
                  Try ROI Calculator
                </Button>
              </Stack>
            </motion.div>
          </Grid>

          {/* RIGHT */}
          <Grid item xs={12} md={6}>
            <Box
              sx={{
                pl: { md: 2 },
                mt: { xs: -1, md: -3 }, // ✅ lifts orbit up so bottom never gets cut
              }}
            >
              <OrbitShowcase />
            </Box>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};

export default HeroSection;

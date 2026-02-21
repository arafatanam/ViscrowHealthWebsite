import {
  Box,
  Typography,
  IconButton,
  useTheme,
  useMediaQuery,
} from "@mui/material";
import { LinkedIn, Twitter, Facebook } from "@mui/icons-material";
import { NavLink } from "react-router-dom";

const Footer = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));

  return (
    <Box
      component="footer"
      sx={{
        backgroundColor: "#000000",
        py: 4,
      }}
    >
      <Box
        sx={{
          maxWidth: 1400,
          mx: "auto",
          px: 3,
          position: "relative",
          minHeight: isMobile ? "auto" : 50,
          display: "flex",
          alignItems: "center", // Center all content vertically
        }}
      >
        {/* Desktop Layout */}
        {!isMobile ? (
          // Desktop: Three-column layout with centered copyright
          <Box
            sx={{
              display: "flex",
              alignItems: "center", // Ensure all items are vertically centered
              justifyContent: "space-between",
              position: "relative",
              width: "100%",
            }}
          >
            {/* Left Section - Policy Links */}
            <Box
              sx={{
                display: "flex",
                gap: 3,
                flex: 1,
                alignItems: "center", // Center vertically within this section
              }}
            >
              <Typography
                component={NavLink}
                to={"/privacy-policy"}
                variant="body2"
                sx={{
                  color: "white",
                  textDecoration: "none",
                  "&:hover": { textDecoration: "underline" },
                }}
              >
                Privacy Policy
              </Typography>
              <Typography
                component={NavLink}
                to={"/terms-of-use"}
                variant="body2"
                sx={{
                  color: "white",
                  textDecoration: "none",
                  "&:hover": { textDecoration: "underline" },
                }}
              >
                Terms of Use
              </Typography>
              <Typography
                component={NavLink}
                to={"/usage-policy"}
                variant="body2"
                sx={{
                  color: "white",
                  textDecoration: "none",
                  "&:hover": { textDecoration: "underline" },
                }}
              >
                Usage Policy
              </Typography>
            </Box>

            {/* Center Section - Copyright (absolutely centered) */}
            <Typography
              color="white"
              variant="body2"
              sx={{
                position: "absolute",
                left: "50%",
                top: "50%",
                transform: "translate(-50%, -50%)",
                whiteSpace: "nowrap",
              }}
            >
              © 2024 Viscrow Health Inc. All rights reserved.
            </Typography>

            {/* Right Section - Social Icons */}
            <Box
              sx={{
                display: "flex",
                gap: 1,
                justifyContent: "flex-end",
                flex: 1,
                alignItems: "center", // Center vertically within this section
              }}
            >
              <IconButton
                component="a"
                href="https://www.linkedin.com/company/viscrowhealth/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                sx={{
                  color: "white",
                  "&:hover": {
                    backgroundColor: "rgba(255, 255, 255, 0.1)",
                  },
                }}
              >
                <LinkedIn />
              </IconButton>
              <IconButton
                component="a"
                aria-label="Twitter"
                href="https://x.com/ViscrowHealth"
                target="_blank"
                rel="noopener noreferrer"
                sx={{
                  color: "white",
                  "&:hover": {
                    backgroundColor: "rgba(255, 255, 255, 0.1)",
                  },
                }}
              >
                <Twitter />
              </IconButton>
              <IconButton
                component="a"
                href="https://www.facebook.com/profile.php?id=61571357776785"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                sx={{
                  color: "white",
                  "&:hover": {
                    backgroundColor: "rgba(255, 255, 255, 0.1)",
                  },
                }}
              >
                <Facebook />
              </IconButton>
            </Box>
          </Box>
        ) : (
          // Mobile/Tablet: Vertical layout
          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 3,
              width: "100%",
            }}
          >
            {/* Policy Links - Stacked */}
            <Box
              sx={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 1.5,
              }}
            >
              <Typography
                component={NavLink}
                to={"/privacy-policy"}
                variant="body2"
                sx={{
                  color: "white",
                  textDecoration: "none",
                  "&:hover": { textDecoration: "underline" },
                }}
              >
                Privacy Policy
              </Typography>
              <Typography
                component={NavLink}
                to={"/terms-of-use"}
                variant="body2"
                sx={{
                  color: "white",
                  textDecoration: "none",
                  "&:hover": { textDecoration: "underline" },
                }}
              >
                Terms of Use
              </Typography>
              <Typography
                component={NavLink}
                to={"/usage-policy"}
                variant="body2"
                sx={{
                  color: "white",
                  textDecoration: "none",
                  "&:hover": { textDecoration: "underline" },
                }}
              >
                Usage Policy
              </Typography>
            </Box>

            {/* Copyright */}
            <Typography color="white" variant="body2">
              © 2024 Viscrow Health Inc. All rights reserved.
            </Typography>

            {/* Social Icons */}
            <Box sx={{ display: "flex", gap: 1 }}>
              <IconButton
                component="a"
                href="https://www.linkedin.com/company/viscrowhealth/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                sx={{
                  color: "white",
                  "&:hover": {
                    backgroundColor: "rgba(255, 255, 255, 0.1)",
                  },
                }}
              >
                <LinkedIn />
              </IconButton>
              <IconButton
                component="a"
                aria-label="Twitter"
                href="https://x.com/ViscrowHealth"
                target="_blank"
                rel="noopener noreferrer"
                sx={{
                  color: "white",
                  "&:hover": {
                    backgroundColor: "rgba(255, 255, 255, 0.1)",
                  },
                }}
              >
                <Twitter />
              </IconButton>
              <IconButton
                component="a"
                href="https://www.facebook.com/profile.php?id=61571357776785"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                sx={{
                  color: "white",
                  "&:hover": {
                    backgroundColor: "rgba(255, 255, 255, 0.1)",
                  },
                }}
              >
                <Facebook />
              </IconButton>
            </Box>
          </Box>
        )}
      </Box>
    </Box>
  );
};

export default Footer;

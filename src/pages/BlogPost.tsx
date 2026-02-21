import { useParams, Link as RouterLink, useNavigate } from "react-router-dom";
import posts from "../utils/posts";
import { MDXProvider } from "@mdx-js/react";
import {
  Box,
  Container,
  Typography,
  Chip,
  Stack,
  Divider,
  IconButton,
  Button,
  Paper,
  Avatar,
  Fade,
  Breadcrumbs,
  Link,
  useTheme,
  alpha,
  Grid,
} from "@mui/material";
import {
  CalendarToday,
  AccessTime,
  ArrowBack,
  ArrowForward,
  LocalOffer,
  Home,
  Article,
} from "@mui/icons-material";
import { useState, useEffect } from "react";

export default function BlogPost() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const theme = useTheme();

  const post = posts.find((p) => p.slug === slug);
  const postIndex = posts.findIndex((p) => p.slug === slug);
  const prevPost = postIndex > 0 ? posts[postIndex - 1] : null;
  const nextPost = postIndex < posts.length - 1 ? posts[postIndex + 1] : null;

  if (!post) {
    return (
      <Container maxWidth="md" sx={{ py: 10, textAlign: "center" }}>
        <Article sx={{ fontSize: 60, color: "text.secondary", mb: 3 }} />
        <Typography variant="h5" gutterBottom>
          Post not found
        </Typography>
        <Typography color="text.secondary" sx={{ mb: 4 }}>
          The blog post you're looking for doesn't exist.
        </Typography>
        <Button
          variant="outlined"
          startIcon={<ArrowBack />}
          onClick={() => navigate("/blog")}
        >
          Back to Blog
        </Button>
      </Container>
    );
  }

  const { Component, title, date, description, tags } = post;

  // Custom MDX components with subtle color accents
  const mdxComponents = {
    h1: (props: any) => (
      <Typography
        variant="h3"
        gutterBottom
        sx={{ mt: 6, mb: 3, fontWeight: 600 }}
        {...props}
      />
    ),
    h2: (props: any) => (
      <Box sx={{ position: "relative", mb: 3, mt: 5 }}>
        <Box
          sx={{
            position: "absolute",
            left: -20,
            top: "50%",
            transform: "translateY(-50%)",
            width: 4,
            height: "70%",
            background: `linear-gradient(180deg, ${theme.palette.primary.main}, ${theme.palette.secondary.main})`,
            borderRadius: 2,
            display: { xs: "none", md: "block" },
          }}
        />
        <Typography variant="h4" sx={{ fontWeight: 600 }} {...props} />
      </Box>
    ),
    h3: (props: any) => (
      <Typography
        variant="h5"
        gutterBottom
        sx={{
          mt: 4,
          mb: 2,
          fontWeight: 600,
          color: theme.palette.primary.main,
        }}
        {...props}
      />
    ),
    p: (props: any) => (
      <Typography
        paragraph
        sx={{ fontSize: "1rem", lineHeight: 1.7, mb: 3 }}
        {...props}
      />
    ),
    ul: (props: any) => (
      <Box
        component="ul"
        sx={{ fontSize: "1rem", lineHeight: 1.7, mb: 3, pl: 3 }}
        {...props}
      />
    ),
    ol: (props: any) => (
      <Box
        component="ol"
        sx={{ fontSize: "1rem", lineHeight: 1.7, mb: 3, pl: 3 }}
        {...props}
      />
    ),
    li: (props: any) => <Box component="li" sx={{ mb: 1 }} {...props} />,
    blockquote: (props: any) => (
      <Box
        sx={{
          position: "relative",
          pl: 3,
          py: 1,
          my: 3,
          "&::before": {
            content: '""',
            position: "absolute",
            left: 0,
            top: 0,
            bottom: 0,
            width: 4,
            background: `linear-gradient(180deg, ${theme.palette.primary.main}, ${theme.palette.secondary.main})`,
            borderRadius: 2,
          },
          bgcolor: alpha(theme.palette.primary.main, 0.02),
          fontStyle: "italic",
        }}
        {...props}
      />
    ),
    code: (props: any) => {
      if (props.className) {
        return (
          <Box
            component="pre"
            sx={{
              p: 2,
              my: 3,
              bgcolor: theme.palette.mode === "dark" ? "grey.900" : "grey.100",
              borderRadius: 1,
              overflowX: "auto",
              fontSize: "0.9rem",
              borderLeft: `3px solid ${theme.palette.primary.main}`,
            }}
          >
            <code {...props} />
          </Box>
        );
      }
      return (
        <Box
          component="code"
          sx={{
            px: 0.5,
            py: 0.2,
            bgcolor: alpha(theme.palette.primary.main, 0.08),
            borderRadius: 0.5,
            fontSize: "0.9rem",
            color: theme.palette.primary.main,
          }}
          {...props}
        />
      );
    },
    hr: () => (
      <Divider
        sx={{
          my: 5,
          background: `linear-gradient(90deg, transparent, ${theme.palette.primary.main}, transparent)`,
        }}
      />
    ),
    a: (props: any) => (
      <Link
        {...props}
        sx={{
          color: theme.palette.primary.main,
          textDecoration: "none",
          borderBottom: `1px solid ${alpha(theme.palette.primary.main, 0.3)}`,
          transition: "border-color 0.2s ease",
          "&:hover": {
            borderBottomColor: theme.palette.primary.main,
          },
        }}
      />
    ),
  };

  return (
    <Box sx={{ py: { xs: 4, md: 8 } }}>
      <Container maxWidth="md">
        <Fade in timeout={600}>
          <Box>
            {/* Breadcrumbs with colored separator */}
            <Breadcrumbs
              separator="›"
              sx={{
                mb: 4,
                "& .MuiBreadcrumbs-separator": {
                  color: theme.palette.primary.main,
                  fontSize: "1.2rem",
                },
              }}
            >
              <Link
                component={RouterLink}
                to="/"
                sx={{ color: "text.secondary", textDecoration: "none" }}
              >
                Home
              </Link>
              <Link
                component={RouterLink}
                to="/blog"
                sx={{ color: "text.secondary", textDecoration: "none" }}
              >
                Blog
              </Link>
              <Typography color="text.primary">{title}</Typography>
            </Breadcrumbs>

            {/* Header with colored underline */}
            <Box sx={{ mb: 5, position: "relative" }}>
              <Typography
                variant="h2"
                gutterBottom
                sx={{
                  fontWeight: 700,
                  fontSize: { xs: "2rem", md: "2.5rem" },
                  lineHeight: 1.2,
                  mb: 2,
                  background: `linear-gradient(135deg, ${theme.palette.text.primary} 0%, ${theme.palette.primary.main} 100%)`,
                  backgroundClip: "text",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                {title}
              </Typography>

              <Box
                sx={{
                  width: 80,
                  height: 3,
                  background: `linear-gradient(90deg, ${theme.palette.primary.main}, ${theme.palette.secondary.main})`,
                  borderRadius: 2,
                  mb: 3,
                }}
              />

              {description && (
                <Typography
                  variant="body1"
                  color="text.secondary"
                  sx={{
                    mb: 3,
                    fontSize: "1.1rem",
                    lineHeight: 1.6,
                  }}
                >
                  {description}
                </Typography>
              )}

              <Stack
                direction="row"
                spacing={2}
                alignItems="center"
                sx={{ mb: 3 }}
              >
                <Avatar
                  sx={{
                    bgcolor: theme.palette.primary.main,
                    width: 36,
                    height: 36,
                  }}
                >
                  A
                </Avatar>
                <Box>
                  <Typography variant="body2" fontWeight={600}>
                    Author Name
                  </Typography>
                  <Stack direction="row" spacing={2} alignItems="center">
                    <Stack direction="row" spacing={0.5} alignItems="center">
                      <CalendarToday
                        sx={{ fontSize: 12, color: theme.palette.primary.main }}
                      />
                      <Typography variant="caption" color="text.secondary">
                        {new Date(date).toLocaleDateString("en-US", {
                          year: "numeric",
                          month: "long",
                          day: "numeric",
                        })}
                      </Typography>
                    </Stack>
                    <Typography variant="caption" color="text.secondary">
                      ·
                    </Typography>
                    <Stack direction="row" spacing={0.5} alignItems="center">
                      <AccessTime
                        sx={{ fontSize: 12, color: theme.palette.primary.main }}
                      />
                      <Typography variant="caption" color="text.secondary">
                        5 min read
                      </Typography>
                    </Stack>
                  </Stack>
                </Box>
              </Stack>

              {tags && tags.length > 0 && (
                <Stack
                  direction="row"
                  spacing={1}
                  sx={{ flexWrap: "wrap", gap: 0.5 }}
                >
                  <LocalOffer
                    sx={{
                      fontSize: 16,
                      color: theme.palette.primary.main,
                      mr: 0.5,
                    }}
                  />
                  {tags.map((tag) => (
                    <Chip
                      key={tag}
                      label={tag}
                      size="small"
                      sx={{
                        height: 24,
                        fontSize: "0.75rem",
                        backgroundColor: alpha(
                          theme.palette.primary.main,
                          0.08,
                        ),
                        color: theme.palette.primary.main,
                        border: "none",
                      }}
                    />
                  ))}
                </Stack>
              )}
            </Box>

            <Divider sx={{ mb: 5 }} />

            {/* Article Content */}
            <Box
              sx={{
                "& img": {
                  maxWidth: "100%",
                  height: "auto",
                  borderRadius: 1,
                  my: 3,
                },
              }}
            >
              <MDXProvider components={mdxComponents}>
                <Component />
              </MDXProvider>
            </Box>

            <Divider sx={{ my: 5 }} />

            {/* Navigation with colored borders */}
            <Grid container spacing={3}>
              <Grid item xs={12} sm={6}>
                {prevPost && (
                  <Paper
                    variant="outlined"
                    sx={{
                      p: 2.5,
                      borderRadius: 2,
                      borderColor: alpha(theme.palette.divider, 0.5),
                      transition: "all 0.3s ease",
                      cursor: "pointer",
                      position: "relative",
                      overflow: "hidden",
                      "&:hover": {
                        borderColor: theme.palette.primary.main,
                        "& .nav-accent": {
                          width: "100%",
                        },
                      },
                    }}
                    onClick={() => navigate(`/blog/${prevPost.slug}`)}
                  >
                    <Box
                      className="nav-accent"
                      sx={{
                        position: "absolute",
                        bottom: 0,
                        left: 0,
                        height: 3,
                        width: 0,
                        background: `linear-gradient(90deg, ${theme.palette.primary.main}, ${theme.palette.secondary.main})`,
                        transition: "width 0.3s ease",
                      }}
                    />
                    <Stack direction="row" spacing={2} alignItems="center">
                      <ArrowBack color="primary" sx={{ fontSize: 20 }} />
                      <Box sx={{ flexGrow: 1 }}>
                        <Typography variant="caption" color="text.secondary">
                          Previous Post
                        </Typography>
                        <Typography variant="body2" fontWeight={500}>
                          {prevPost.title}
                        </Typography>
                      </Box>
                    </Stack>
                  </Paper>
                )}
              </Grid>
              <Grid item xs={12} sm={6}>
                {nextPost && (
                  <Paper
                    variant="outlined"
                    sx={{
                      p: 2.5,
                      borderRadius: 2,
                      borderColor: alpha(theme.palette.divider, 0.5),
                      transition: "all 0.3s ease",
                      cursor: "pointer",
                      position: "relative",
                      overflow: "hidden",
                      "&:hover": {
                        borderColor: theme.palette.primary.main,
                        "& .nav-accent": {
                          width: "100%",
                        },
                      },
                    }}
                    onClick={() => navigate(`/blog/${nextPost.slug}`)}
                  >
                    <Box
                      className="nav-accent"
                      sx={{
                        position: "absolute",
                        bottom: 0,
                        left: 0,
                        height: 3,
                        width: 0,
                        background: `linear-gradient(90deg, ${theme.palette.primary.main}, ${theme.palette.secondary.main})`,
                        transition: "width 0.3s ease",
                      }}
                    />
                    <Stack direction="row" spacing={2} alignItems="center">
                      <Box sx={{ flexGrow: 1, textAlign: "right" }}>
                        <Typography variant="caption" color="text.secondary">
                          Next Post
                        </Typography>
                        <Typography variant="body2" fontWeight={500}>
                          {nextPost.title}
                        </Typography>
                      </Box>
                      <ArrowForward color="primary" sx={{ fontSize: 20 }} />
                    </Stack>
                  </Paper>
                )}
              </Grid>
            </Grid>
          </Box>
        </Fade>
      </Container>
    </Box>
  );
}

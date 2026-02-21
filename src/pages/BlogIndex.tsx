import { Link as RouterLink } from "react-router-dom";
import posts from "../utils/posts";
import {
  Box,
  Container,
  Grid,
  Card,
  CardActionArea,
  CardContent,
  Typography,
  Chip,
  Stack,
  Fade,
  Divider,
  useTheme,
  alpha,
} from "@mui/material";
import { CalendarToday, AccessTime, ArrowForward } from "@mui/icons-material";

export default function BlogIndex() {
  const theme = useTheme();

  // Sort posts by date (newest first)
  const sortedPosts = [...posts].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime(),
  );

  // Get featured post (most recent)
  const featuredPost = sortedPosts[0];
  const regularPosts = sortedPosts.slice(1);

  return (
    <Box sx={{ py: { xs: 8, md: 12 } }}>
      <Container maxWidth="lg">
        {/* Header Section with subtle gradient */}
        <Box
          sx={{
            mb: 8,
            textAlign: "center",
            position: "relative",
            "&::after": {
              content: '""',
              position: "absolute",
              bottom: -20,
              left: "50%",
              transform: "translateX(-50%)",
              width: 60,
              height: 3,
              background: `linear-gradient(90deg, ${theme.palette.primary.main}, ${theme.palette.secondary.main})`,
              borderRadius: 2,
            },
          }}
        >
          <Typography
            variant="h3"
            component="h1"
            sx={{
              fontWeight: 600,
              mb: 2,
              letterSpacing: "-0.02em",
              background: `linear-gradient(135deg, ${theme.palette.text.primary} 0%, ${theme.palette.primary.main} 100%)`,
              backgroundClip: "text",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            Blog
          </Typography>
          <Typography
            variant="body1"
            color="text.secondary"
            sx={{ maxWidth: 600, mx: "auto" }}
          >
            Thoughts, ideas, and insights on technology, development, and design
          </Typography>
        </Box>

        {posts.length === 0 ? (
          <Box sx={{ textAlign: "center", py: 10 }}>
            <Typography variant="h6" color="text.secondary" gutterBottom>
              No posts yet
            </Typography>
            <Typography color="text.secondary">
              Check back soon for new content!
            </Typography>
          </Box>
        ) : (
          <>
            {/* Featured Post - with colored accent border */}
            {featuredPost && (
              <Fade in timeout={600}>
                <Card
                  sx={{
                    mb: 8,
                    borderRadius: 2,
                    border: "none",
                    position: "relative",
                    overflow: "hidden",
                    boxShadow: theme.shadows[2],
                    transition: "all 0.3s ease",
                    "&:hover": {
                      boxShadow: theme.shadows[8],
                      transform: "translateY(-2px)",
                      "& .featured-accent": {
                        width: "100%",
                      },
                    },
                  }}
                >
                  {/* Color accent bar */}
                  <Box
                    className="featured-accent"
                    sx={{
                      position: "absolute",
                      top: 0,
                      left: 0,
                      height: 4,
                      width: "30%",
                      background: `linear-gradient(90deg, ${theme.palette.primary.main}, ${theme.palette.secondary.main})`,
                      transition: "width 0.4s ease",
                      zIndex: 1,
                    }}
                  />

                  <CardActionArea
                    component={RouterLink}
                    to={`/blog/${featuredPost.slug}`}
                  >
                    <Grid container>
                      <Grid item xs={12} md={8}>
                        <CardContent sx={{ p: { xs: 3, md: 4 } }}>
                          <Typography
                            variant="overline"
                            sx={{
                              fontWeight: 500,
                              letterSpacing: "0.5px",
                              mb: 1,
                              display: "block",
                              color: theme.palette.primary.main,
                            }}
                          >
                            Featured Post
                          </Typography>

                          <Typography
                            variant="h4"
                            gutterBottom
                            sx={{
                              fontWeight: 600,
                              lineHeight: 1.3,
                              mb: 2,
                            }}
                          >
                            {featuredPost.title}
                          </Typography>

                          {featuredPost.description && (
                            <Typography
                              variant="body1"
                              color="text.secondary"
                              sx={{
                                mb: 3,
                                lineHeight: 1.6,
                              }}
                            >
                              {featuredPost.description}
                            </Typography>
                          )}

                          <Stack
                            direction="row"
                            spacing={2}
                            alignItems="center"
                            sx={{ mb: 2 }}
                          >
                            <Stack
                              direction="row"
                              spacing={1}
                              alignItems="center"
                            >
                              <CalendarToday
                                sx={{
                                  fontSize: 14,
                                  color: theme.palette.primary.main,
                                }}
                              />
                              <Typography
                                variant="body2"
                                color="text.secondary"
                              >
                                {new Date(featuredPost.date).toLocaleDateString(
                                  "en-US",
                                  {
                                    year: "numeric",
                                    month: "long",
                                    day: "numeric",
                                  },
                                )}
                              </Typography>
                            </Stack>
                            <Stack
                              direction="row"
                              spacing={1}
                              alignItems="center"
                            >
                              <AccessTime
                                sx={{
                                  fontSize: 14,
                                  color: theme.palette.primary.main,
                                }}
                              />
                              <Typography
                                variant="body2"
                                color="text.secondary"
                              >
                                5 min read
                              </Typography>
                            </Stack>
                          </Stack>

                          {featuredPost.tags &&
                            featuredPost.tags.length > 0 && (
                              <Stack
                                direction="row"
                                spacing={1}
                                sx={{ flexWrap: "wrap", gap: 0.5 }}
                              >
                                {featuredPost.tags.map((tag) => (
                                  <Chip
                                    key={tag}
                                    label={tag}
                                    size="small"
                                    sx={{
                                      backgroundColor: alpha(
                                        theme.palette.primary.main,
                                        0.08,
                                      ),
                                      color: theme.palette.primary.main,
                                      fontSize: "0.75rem",
                                      "&:hover": {
                                        backgroundColor: alpha(
                                          theme.palette.primary.main,
                                          0.15,
                                        ),
                                      },
                                    }}
                                  />
                                ))}
                              </Stack>
                            )}
                        </CardContent>
                      </Grid>
                      <Grid
                        item
                        xs={12}
                        md={4}
                        sx={{
                          display: { xs: "none", md: "flex" },
                          alignItems: "center",
                          justifyContent: "center",
                          background: `linear-gradient(135deg, ${alpha(theme.palette.primary.main, 0.04)} 0%, ${alpha(theme.palette.secondary.main, 0.04)} 100%)`,
                          p: 4,
                        }}
                      >
                        <Typography
                          variant="h2"
                          sx={{
                            background: `linear-gradient(135deg, ${alpha(theme.palette.primary.main, 0.2)} 0%, ${alpha(theme.palette.secondary.main, 0.2)} 100%)`,
                            backgroundClip: "text",
                            WebkitBackgroundClip: "text",
                            WebkitTextFillColor: "transparent",
                            fontWeight: 700,
                          }}
                        >
                          Featured
                        </Typography>
                      </Grid>
                    </Grid>
                  </CardActionArea>
                </Card>
              </Fade>
            )}

            {/* Regular Posts Grid */}
            {regularPosts.length > 0 && (
              <>
                <Divider sx={{ mb: 6 }}>
                  <Chip
                    label="All Articles"
                    size="small"
                    sx={{
                      px: 2,
                      backgroundColor: alpha(theme.palette.primary.main, 0.08),
                      color: theme.palette.primary.main,
                      fontWeight: 500,
                      border: "none",
                    }}
                  />
                </Divider>

                <Grid container spacing={4}>
                  {regularPosts.map((post, index) => (
                    <Grid item xs={12} md={6} lg={4} key={post.slug}>
                      <Fade in timeout={600 + index * 100}>
                        <Card
                          sx={{
                            height: "100%",
                            display: "flex",
                            flexDirection: "column",
                            borderRadius: 2,
                            border: `1px solid ${alpha(theme.palette.divider, 0.5)}`,
                            transition: "all 0.3s ease",
                            position: "relative",
                            overflow: "hidden",
                            "&:hover": {
                              transform: "translateY(-4px)",
                              boxShadow: theme.shadows[6],
                              borderColor: theme.palette.primary.main,
                              "& .card-dot": {
                                transform: "scale(6)",
                                opacity: 0.1,
                              },
                              "& .read-more-arrow": {
                                transform: "translateX(4px)",
                                color: theme.palette.primary.main,
                              },
                            },
                          }}
                        >
                          {/* Decorative dot */}
                          <Box
                            className="card-dot"
                            sx={{
                              position: "absolute",
                              top: -10,
                              right: -10,
                              width: 20,
                              height: 20,
                              borderRadius: "50%",
                              background: theme.palette.primary.main,
                              opacity: 0.3,
                              transition: "all 0.4s ease",
                            }}
                          />

                          <CardActionArea
                            component={RouterLink}
                            to={`/blog/${post.slug}`}
                            sx={{
                              height: "100%",
                              display: "flex",
                              flexDirection: "column",
                              alignItems: "flex-start",
                            }}
                          >
                            <CardContent
                              sx={{
                                p: 3,
                                width: "100%",
                                position: "relative",
                                zIndex: 1,
                              }}
                            >
                              {/* Minimal colored line */}
                              <Box
                                sx={{
                                  width: 40,
                                  height: 2,
                                  background: `linear-gradient(90deg, ${theme.palette.primary.main}, ${theme.palette.secondary.main})`,
                                  mb: 2,
                                  borderRadius: 1,
                                }}
                              />

                              <Typography
                                variant="h6"
                                gutterBottom
                                sx={{
                                  fontWeight: 600,
                                  lineHeight: 1.3,
                                  mb: 1.5,
                                }}
                              >
                                {post.title}
                              </Typography>

                              <Stack
                                direction="row"
                                spacing={1.5}
                                alignItems="center"
                                sx={{ mb: 1.5 }}
                              >
                                <Typography
                                  variant="caption"
                                  color="text.secondary"
                                >
                                  {new Date(post.date).toLocaleDateString(
                                    "en-US",
                                    {
                                      month: "short",
                                      day: "numeric",
                                      year: "numeric",
                                    },
                                  )}
                                </Typography>
                                <Typography
                                  variant="caption"
                                  color="text.secondary"
                                >
                                  ·
                                </Typography>
                                <Typography
                                  variant="caption"
                                  color="text.secondary"
                                >
                                  3 min read
                                </Typography>
                              </Stack>

                              {post.description && (
                                <Typography
                                  variant="body2"
                                  color="text.secondary"
                                  sx={{
                                    mb: 2,
                                    lineHeight: 1.6,
                                  }}
                                >
                                  {post.description.length > 120
                                    ? `${post.description.substring(0, 120)}...`
                                    : post.description}
                                </Typography>
                              )}

                              {post.tags && post.tags.length > 0 && (
                                <Stack
                                  direction="row"
                                  spacing={0.5}
                                  sx={{ flexWrap: "wrap", gap: 0.5, mb: 2 }}
                                >
                                  {post.tags.slice(0, 2).map((tag) => (
                                    <Chip
                                      key={tag}
                                      label={tag}
                                      size="small"
                                      sx={{
                                        height: 22,
                                        fontSize: "0.7rem",
                                        backgroundColor: alpha(
                                          theme.palette.text.secondary,
                                          0.08,
                                        ),
                                        color: theme.palette.text.secondary,
                                      }}
                                    />
                                  ))}
                                </Stack>
                              )}

                              <Stack
                                direction="row"
                                alignItems="center"
                                sx={{
                                  color: theme.palette.text.secondary,
                                  mt: "auto",
                                }}
                              >
                                <Typography variant="body2" fontWeight={500}>
                                  Read article
                                </Typography>
                                <ArrowForward
                                  className="read-more-arrow"
                                  sx={{
                                    fontSize: 16,
                                    ml: 0.5,
                                    transition:
                                      "transform 0.3s ease, color 0.3s ease",
                                  }}
                                />
                              </Stack>
                            </CardContent>
                          </CardActionArea>
                        </Card>
                      </Fade>
                    </Grid>
                  ))}
                </Grid>
              </>
            )}
          </>
        )}
      </Container>
    </Box>
  );
}

import React, { useState } from "react";
import {
  Box,
  Container,
  TextField,
  Typography,
  Grid,
  Button,
  Slider,
  Tooltip,
  IconButton,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Divider,
  Paper,
  useTheme,
  alpha,
  Stack,
  Card,
  CardContent,
} from "@mui/material";
import InfoIcon from "@mui/icons-material/Info";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import TrendingUpIcon from "@mui/icons-material/TrendingUp";
import CalculateIcon from "@mui/icons-material/Calculate";
import { Line } from "react-chartjs-2";
import CountUp from "react-countup";
import {
  Chart as ChartJS,
  LineElement,
  CategoryScale,
  LinearScale,
  PointElement,
  Tooltip as ChartTooltip,
  Legend,
  Filler,
} from "chart.js";

ChartJS.register(
  LineElement,
  CategoryScale,
  LinearScale,
  PointElement,
  ChartTooltip,
  Legend,
  Filler,
);

const RoiCalculator = () => {
  const theme = useTheme();
  const [monthlyClaimVolume, setMonthlyClaimVolume] = useState<number | null>(
    500,
  );
  const [avgReimbursement, setAvgReimbursement] = useState<number | null>(100);
  const [billingSalary, setBillingSalary] = useState<string>("60000");
  const [percentReimbursement, setPercentReimbursement] = useState(85);
  const [resubmissionRate, setResubmissionRate] = useState<number | null>(15);
  const [showResults, setShowResults] = useState(false);

  const billingSalaryNumber = Number(billingSalary) || 0;

  const annualPracticeRevenue =
    monthlyClaimVolume && avgReimbursement
      ? monthlyClaimVolume * avgReimbursement * 12
      : 0;

  const revenueWithCurrent =
    annualPracticeRevenue * (percentReimbursement / 100);
  const revenueWithViscrow = annualPracticeRevenue * 0.95;
  const potentialGain = revenueWithViscrow - revenueWithCurrent;
  const adjustedAnnualGain = potentialGain - 12000;
  const threeYearGain = adjustedAnnualGain * 3 + billingSalaryNumber * 3;

  const intervals = Array.from({ length: 6 }, (_, i) => `Month ${6 * (i + 1)}`);
  const roiProjection = intervals.map(
    (_, i) => (threeYearGain / 36) * (6 * (i + 1)),
  );

  const otherBillingCostAnnual =
    (monthlyClaimVolume ?? 0) * (avgReimbursement ?? 0) * 0.06 * 12;
  const otherBillingCostProjection = intervals.map(
    (_, i) => (otherBillingCostAnnual / 36) * (6 * (i + 1)),
  );

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    animation: { duration: 600, easing: "easeOutQuart" as const },
    interaction: { mode: "index" as const, intersect: false },
    plugins: {
      legend: {
        position: "top" as const,
        labels: {
          font: { family: "'Inter', 'Helvetica Neue', sans-serif", size: 12 },
          color: theme.palette.text.secondary,
          boxWidth: 12,
          boxHeight: 12,
          padding: 15,
        },
      },
      tooltip: {
        mode: "index" as const,
        intersect: false,
        backgroundColor: theme.palette.background.paper,
        titleColor: theme.palette.text.primary,
        bodyColor: theme.palette.text.secondary,
        borderColor: theme.palette.divider,
        borderWidth: 1,
        padding: 10,
        cornerRadius: 8,
        callbacks: {
          label: function (context: any) {
            let label = context.dataset.label || "";
            if (label) {
              label += ": ";
            }
            if (context.parsed.y !== null) {
              label += new Intl.NumberFormat("en-US", {
                style: "currency",
                currency: "USD",
                minimumFractionDigits: 0,
                maximumFractionDigits: 0,
              }).format(context.parsed.y);
            }
            return label;
          },
        },
      },
    },
    scales: {
      x: {
        ticks: {
          color: theme.palette.text.secondary,
          font: { family: "'Inter', 'Helvetica Neue', sans-serif", size: 11 },
          padding: 8,
        },
        grid: { color: alpha(theme.palette.divider, 0.1), drawBorder: false },
      },
      y: {
        ticks: {
          color: theme.palette.text.secondary,
          font: { family: "'Inter', 'Helvetica Neue', sans-serif", size: 11 },
          padding: 8,
          callback: function (value: any) {
            return "$" + value.toLocaleString();
          },
        },
        grid: { color: alpha(theme.palette.divider, 0.1), drawBorder: false },
      },
    },
    elements: {
      point: { radius: 0, hoverRadius: 4 },
      line: { borderWidth: 2 },
    },
  };

  return (
    <Box
      sx={{
        pt: { xs: 10, md: 12 }, // Increased spacing to match blog page
        pb: { xs: 6, md: 8 },
        backgroundColor: "#ffffff",
      }}
    >
      {/* Changed from maxWidth="lg" to "md" to decrease width */}
      <Container maxWidth="md">
        {/* Header - Blog style with increased spacing */}
        <Box sx={{ mb: 6, textAlign: "center" }}>
          <Typography
            variant="h3"
            sx={{
              fontWeight: 700,
              fontSize: { xs: "2rem", md: "2.5rem" },
              mb: 2,
              background: `linear-gradient(135deg, ${theme.palette.text.primary} 0%, ${theme.palette.primary.main} 100%)`,
              backgroundClip: "text",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            ROI Calculator
          </Typography>
          <Typography
            variant="body1"
            color="text.secondary"
            sx={{ maxWidth: 600, mx: "auto" }}
          >
            Estimate your potential reimbursement gains and cost savings over
            time
          </Typography>
          <Box
            sx={{
              width: 60,
              height: 3,
              background: `linear-gradient(90deg, ${theme.palette.primary.main}, ${theme.palette.secondary.main})`,
              borderRadius: 2,
              mx: "auto",
              mt: 2,
            }}
          />
        </Box>

        {/* Main Card */}
        <Paper
          elevation={0}
          sx={{
            borderRadius: 3,
            border: `1px solid ${alpha(theme.palette.divider, 0.5)}`,
            overflow: "hidden",
            mb: 4,
          }}
        >
          {/* Input Section */}
          <Box sx={{ p: { xs: 3, md: 4 } }}>
            <Typography
              variant="h6"
              fontWeight={600}
              gutterBottom
              sx={{ mb: 3 }}
            >
              Practice Details
            </Typography>

            <Grid container spacing={3}>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label="Monthly Claim Volume"
                  type="number"
                  value={monthlyClaimVolume ?? ""}
                  onChange={(e) =>
                    setMonthlyClaimVolume(
                      e.target.value === "" ? null : Number(e.target.value),
                    )
                  }
                  size="small"
                  sx={{
                    "& .MuiOutlinedInput-root": {
                      borderRadius: 2,
                    },
                  }}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label="Avg. Reimbursement per Claim ($)"
                  type="number"
                  value={avgReimbursement ?? ""}
                  onChange={(e) =>
                    setAvgReimbursement(
                      e.target.value === "" ? null : Number(e.target.value),
                    )
                  }
                  size="small"
                  sx={{
                    "& .MuiOutlinedInput-root": {
                      borderRadius: 2,
                    },
                  }}
                />
              </Grid>

              {/* Slider Section */}
              <Grid item xs={12}>
                <Box
                  sx={{
                    p: 2.5,
                    backgroundColor: alpha(theme.palette.primary.main, 0.02),
                    borderRadius: 2,
                  }}
                >
                  <Stack
                    direction="row"
                    justifyContent="space-between"
                    alignItems="center"
                    sx={{ mb: 1 }}
                  >
                    <Typography variant="body2" fontWeight={500}>
                      Reimbursement Rate
                    </Typography>
                    <Typography
                      variant="body2"
                      color="primary.main"
                      fontWeight={600}
                    >
                      {percentReimbursement}%
                    </Typography>
                  </Stack>
                  <Typography
                    variant="caption"
                    color="text.secondary"
                    display="block"
                    sx={{ mb: 2 }}
                  >
                    Denial Rate: {100 - percentReimbursement}%
                  </Typography>
                  <Slider
                    value={percentReimbursement}
                    onChange={(_, val) =>
                      setPercentReimbursement(val as number)
                    }
                    min={60}
                    max={100}
                    step={1}
                    valueLabelDisplay="auto"
                    sx={{
                      color: theme.palette.primary.main,
                      "& .MuiSlider-thumb": {
                        width: 16,
                        height: 16,
                      },
                    }}
                  />
                </Box>
              </Grid>

              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label="Percent Requiring Resubmission"
                  type="number"
                  value={resubmissionRate ?? ""}
                  onChange={(e) =>
                    setResubmissionRate(
                      e.target.value === "" ? null : Number(e.target.value),
                    )
                  }
                  size="small"
                  InputProps={{
                    endAdornment: (
                      <Typography sx={{ ml: 1, color: "text.secondary" }}>
                        %
                      </Typography>
                    ),
                  }}
                  sx={{
                    "& .MuiOutlinedInput-root": {
                      borderRadius: 2,
                    },
                  }}
                />
              </Grid>

              <Grid item xs={12} md={6}>
                <Box
                  sx={{ display: "flex", alignItems: "center", height: "100%" }}
                >
                  <Typography variant="body2" sx={{ mr: 2, minWidth: 100 }}>
                    In-house biller?
                  </Typography>
                  <Box display="flex" gap={1.5}>
                    <Button
                      size="small"
                      variant={billingSalary !== "" ? "contained" : "outlined"}
                      onClick={() => setBillingSalary("60000")}
                      sx={{
                        borderRadius: 2,
                        px: 3,
                        textTransform: "none",
                      }}
                    >
                      Yes
                    </Button>
                    <Button
                      size="small"
                      variant={billingSalary === "" ? "contained" : "outlined"}
                      onClick={() => setBillingSalary("")}
                      sx={{
                        borderRadius: 2,
                        px: 3,
                        textTransform: "none",
                      }}
                    >
                      No
                    </Button>
                  </Box>
                </Box>
              </Grid>

              {billingSalary !== "" && (
                <Grid item xs={12}>
                  <TextField
                    fullWidth
                    label="Annual Salary for Medical Coder/Biller"
                    type="number"
                    value={billingSalary}
                    onChange={(e) => setBillingSalary(e.target.value)}
                    size="small"
                    InputProps={{
                      endAdornment: (
                        <Tooltip title="Includes salary + payroll expenses">
                          <IconButton size="small">
                            <InfoIcon fontSize="small" />
                          </IconButton>
                        </Tooltip>
                      ),
                    }}
                    sx={{
                      "& .MuiOutlinedInput-root": {
                        borderRadius: 2,
                      },
                    }}
                  />
                </Grid>
              )}

              <Grid item xs={12}>
                <Accordion
                  sx={{
                    borderRadius: 2,
                    border: `1px solid ${alpha(theme.palette.divider, 0.3)}`,
                    "&:before": { display: "none" },
                  }}
                >
                  <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                    <Typography variant="body2" fontWeight={500}>
                      Advanced Settings
                    </Typography>
                  </AccordionSummary>
                  <AccordionDetails>
                    <Typography variant="body2" color="text.secondary">
                      Optional configurations for assumptions like growth rate,
                      payer mix, etc.
                    </Typography>
                  </AccordionDetails>
                </Accordion>
              </Grid>
            </Grid>

            <Stack
              direction="row"
              spacing={2}
              justifyContent="center"
              sx={{ mt: 4 }}
            >
              <Button
                variant="contained"
                onClick={() => setShowResults(true)}
                startIcon={<CalculateIcon />}
                sx={{
                  px: 4,
                  py: 1,
                  borderRadius: 2,
                  textTransform: "none",
                }}
              >
                Calculate ROI
              </Button>
              <Button
                variant="outlined"
                startIcon={<TrendingUpIcon />}
                sx={{
                  px: 4,
                  py: 1,
                  borderRadius: 2,
                  textTransform: "none",
                }}
              >
                Talk to Sales
              </Button>
            </Stack>
          </Box>

          {/* Results Section */}
          {showResults && (
            <Box
              sx={{
                borderTop: `1px solid ${alpha(theme.palette.divider, 0.5)}`,
                p: { xs: 3, md: 4 },
                backgroundColor: alpha(theme.palette.background.default, 0.5),
              }}
            >
              <Typography variant="h6" fontWeight={600} gutterBottom>
                ROI Summary
              </Typography>

              {/* Key Metrics Cards - Matching blog style */}
              <Grid container spacing={2} sx={{ mb: 4 }}>
                <Grid item xs={12} md={4}>
                  <Card variant="outlined" sx={{ borderRadius: 2 }}>
                    <CardContent>
                      <Typography
                        variant="caption"
                        color="text.secondary"
                        gutterBottom
                      >
                        Annual Practice Revenue
                      </Typography>
                      <Typography variant="h5" fontWeight={600}>
                        <CountUp
                          end={annualPracticeRevenue}
                          duration={1.6}
                          prefix="$"
                          separator=","
                        />
                      </Typography>
                    </CardContent>
                  </Card>
                </Grid>
                <Grid item xs={12} md={4}>
                  <Card
                    variant="outlined"
                    sx={{
                      borderRadius: 2,
                      borderColor: alpha(theme.palette.success.main, 0.3),
                    }}
                  >
                    <CardContent>
                      <Typography
                        variant="caption"
                        color="text.secondary"
                        gutterBottom
                      >
                        Potential Annual Gain
                      </Typography>
                      <Typography
                        variant="h5"
                        fontWeight={600}
                        color="success.main"
                      >
                        <CountUp
                          end={adjustedAnnualGain}
                          duration={1.6}
                          prefix="$"
                          separator=","
                        />
                      </Typography>
                    </CardContent>
                  </Card>
                </Grid>
                <Grid item xs={12} md={4}>
                  <Card
                    variant="outlined"
                    sx={{
                      borderRadius: 2,
                      borderColor: alpha(theme.palette.primary.main, 0.3),
                    }}
                  >
                    <CardContent>
                      <Typography
                        variant="caption"
                        color="text.secondary"
                        gutterBottom
                      >
                        3-Year Total ROI
                      </Typography>
                      <Typography
                        variant="h5"
                        fontWeight={600}
                        color="primary.main"
                      >
                        <CountUp
                          end={threeYearGain}
                          duration={1.6}
                          prefix="$"
                          separator=","
                        />
                      </Typography>
                    </CardContent>
                  </Card>
                </Grid>
              </Grid>

              {/* Detailed Breakdown - Blog style card */}
              <Paper
                variant="outlined"
                sx={{
                  p: 3,
                  borderRadius: 2,
                  mb: 4,
                  backgroundColor: alpha(theme.palette.primary.main, 0.01),
                }}
              >
                <Typography variant="subtitle2" fontWeight={600} gutterBottom>
                  Detailed Breakdown
                </Typography>
                <Grid container spacing={1}>
                  {[
                    {
                      label: "Estimated Annual Revenue:",
                      value: annualPracticeRevenue,
                    },
                    {
                      label: "Current Reimbursement Revenue:",
                      value: revenueWithCurrent,
                    },
                    {
                      label: "Revenue at 95% Efficiency:",
                      value: revenueWithViscrow,
                    },
                    { label: "Our Medical Billing Cost:", value: 12000 },
                    {
                      label: "Other Billing Cost (est.):",
                      value: otherBillingCostAnnual,
                    },
                    {
                      label: "Potential Annual Gain (After Cost):",
                      value: adjustedAnnualGain,
                    },
                    {
                      label: "3-Year ROI (After Cost + Salary Savings):",
                      value: threeYearGain,
                    },
                  ].map((item, idx) => (
                    <Grid item xs={12} key={idx}>
                      <Stack
                        direction="row"
                        justifyContent="space-between"
                        alignItems="center"
                      >
                        <Typography variant="body2" color="text.secondary">
                          {item.label}
                        </Typography>
                        <Typography variant="body2" fontWeight={500}>
                          <CountUp
                            end={item.value}
                            duration={1.6}
                            prefix="$"
                            separator=","
                          />
                        </Typography>
                      </Stack>
                    </Grid>
                  ))}
                </Grid>
              </Paper>

              {/* Chart */}
              <Box sx={{ height: { xs: 280, sm: 340, md: 400 } }}>
                <Line
                  data={{
                    labels: intervals,
                    datasets: [
                      {
                        label: "3-Year Cumulative ROI Projection",
                        data: roiProjection,
                        borderColor: theme.palette.primary.main,
                        backgroundColor: alpha(theme.palette.primary.main, 0.1),
                        fill: true,
                        tension: 0.4,
                      },
                      {
                        label: "Other Billing Cost (ex. Kareo/AdvancedMD)",
                        data: otherBillingCostProjection,
                        borderColor: theme.palette.warning.main,
                        backgroundColor: alpha(theme.palette.warning.main, 0.1),
                        fill: true,
                        tension: 0.3,
                      },
                    ],
                  }}
                  options={chartOptions}
                />
              </Box>
            </Box>
          )}
        </Paper>

        {/* Disclaimer */}
        <Typography
          variant="caption"
          color="text.secondary"
          align="center"
          display="block"
        >
          *This calculator provides estimates based on the information you
          provide. Actual results may vary.
        </Typography>
      </Container>
    </Box>
  );
};

export default RoiCalculator;

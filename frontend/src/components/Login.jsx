import { useState } from "react";
import { useTranslation } from "react-i18next";
import { login } from "../api/auth";
import {
  Box,
  Button,
  TextField,
  Typography,
  Paper,
  Alert,
  Grid,
  Link,
  Container,
  Card,
  CardContent,
  Divider,
  Stack,
} from "@mui/material";
import { Login as LoginIcon, Person, Lock } from "@mui/icons-material";

export default function Login({ onLoggedIn }) {
  const { t } = useTranslation();
  const [form, setForm] = useState({ username: "", password: "" });
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    if (error) setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      const res = await login(form);
      localStorage.setItem("access_token", res.data.access);
      localStorage.setItem("refresh_token", res.data.refresh);
      onLoggedIn(res.data.access);
    } catch (err) {
      setError(err.response?.data || "Login failed");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Container maxWidth="lg" sx={{ py: { xs: 4, md: 6 } }}>
      <Grid container spacing={4} alignItems="center" justifyContent="center">
        {/* Left side - Brand/Info (hidden on mobile) */}
        <Grid item xs={12} md={6} lg={5}>
          <Box sx={{ pr: { md: 4 } }}>
            <Typography
              variant="h2"
              component="h1"
              gutterBottom
              sx={{
                fontWeight: 700,
                fontSize: { xs: "2.5rem", md: "3rem" },
                color: "primary.main",
                mb: 3,
              }}
            >
              Welcome Back
            </Typography>
            <Typography
              variant="h5"
              color="text.secondary"
              sx={{ mb: 4, lineHeight: 1.6 }}
            >
              Sign in to access your dashboard and continue your work
            </Typography>
            
            {/* Feature list */}
            <Stack spacing={2} sx={{ mb: 4 }}>
              {[
                "Access all your projects and files",
                "Collaborate with your team members",
                "Track progress and analytics",
                "Get personalized recommendations",
              ].map((feature, index) => (
                <Box key={index} display="flex" alignItems="center">
                  <Box
                    sx={{
                      width: 8,
                      height: 8,
                      bgcolor: "primary.main",
                      borderRadius: "50%",
                      mr: 2,
                    }}
                  />
                  <Typography variant="body1" color="text.primary">
                    {feature}
                  </Typography>
                </Box>
              ))}
            </Stack>
            
            {/* Stats or testimonials */}
            <Paper
              elevation={0}
              sx={{
                p: 3,
                bgcolor: "primary.lighter",
                borderRadius: 2,
                border: "1px solid",
                borderColor: "primary.light",
              }}
            >
              <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                "This platform has transformed how our team collaborates."
              </Typography>
              <Typography variant="caption" color="text.secondary">
                — Sarah Johnson, Product Manager
              </Typography>
            </Paper>
          </Box>
        </Grid>

        {/* Right side - Login Form */}
        <Grid item xs={12} md={6} lg={5}>
          <Card
            elevation={3}
            sx={{
              borderRadius: 3,
              border: "1px solid",
              borderColor: "divider",
              overflow: "visible",
            }}
          >
            <CardContent sx={{ p: { xs: 3, sm: 4, md: 5 } }}>
              {/* Form Header */}
              <Box sx={{ textAlign: "center", mb: 4 }}>
                <LoginIcon
                  sx={{
                    fontSize: 48,
                    color: "primary.main",
                    mb: 2,
                  }}
                />
                <Typography variant="h4" component="h2" gutterBottom fontWeight={600}>
                  {t("login")}
                </Typography>
                <Typography variant="body1" color="text.secondary">
                  Enter your credentials to continue
                </Typography>
              </Box>

              <form onSubmit={handleSubmit}>
                <Stack spacing={3}>
                  {/* Username Field */}
                  <TextField
                    fullWidth
                    label={t("username") || "Username"}
                    name="username"
                    value={form.username}
                    onChange={handleChange}
                    type="text"
                    required
                    disabled={isSubmitting}
                    autoComplete="username"
                    autoFocus
                    variant="outlined"
                    size="medium"
                    InputProps={{
                      startAdornment: <Person sx={{ mr: 1, color: "action.active" }} />,
                    }}
                    sx={{
                      "& .MuiOutlinedInput-root": {
                        borderRadius: 2,
                        "&:hover": {
                          "& .MuiOutlinedInput-notchedOutline": {
                            borderColor: "primary.main",
                          },
                        },
                      },
                    }}
                  />

                  {/* Password Field */}
                  <TextField
                    fullWidth
                    label={t("password") || "Password"}
                    name="password"
                    value={form.password}
                    onChange={handleChange}
                    type="password"
                    required
                    disabled={isSubmitting}
                    autoComplete="current-password"
                    variant="outlined"
                    size="medium"
                    InputProps={{
                      startAdornment: <Lock sx={{ mr: 1, color: "action.active" }} />,
                    }}
                    sx={{
                      "& .MuiOutlinedInput-root": {
                        borderRadius: 2,
                        "&:hover": {
                          "& .MuiOutlinedInput-notchedOutline": {
                            borderColor: "primary.main",
                          },
                        },
                      },
                    }}
                  />

                  {/* Remember me & Forgot password */}
                  <Box
                    sx={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                    }}
                  >
                    <Box display="flex" alignItems="center">
                      <input
                        type="checkbox"
                        id="remember"
                        style={{
                          marginRight: 8,
                          width: 16,
                          height: 16,
                          cursor: "pointer",
                        }}
                      />
                      <Typography
                        component="label"
                        htmlFor="remember"
                        variant="body2"
                        sx={{ cursor: "pointer", userSelect: "none" }}
                      >
                        Remember me
                      </Typography>
                    </Box>
                    <Link
                      href="#"
                      underline="hover"
                      variant="body2"
                      sx={{
                        color: "primary.main",
                        fontWeight: 500,
                        "&:hover": {
                          color: "primary.dark",
                        },
                      }}
                    >
                      Forgot password?
                    </Link>
                  </Box>

                  {/* Error Message */}
                  {error && (
                    <Alert
                      severity="error"
                      variant="outlined"
                      sx={{
                        borderRadius: 2,
                        "& .MuiAlert-icon": {
                          alignItems: "center",
                        },
                      }}
                      onClose={() => setError("")}
                    >
                      <Typography variant="body2">
                        {typeof error === "string"
                          ? error
                          : JSON.stringify(error)}
                      </Typography>
                    </Alert>
                  )}

                  {/* Submit Button */}
                  <Button
                    type="submit"
                    fullWidth
                    variant="contained"
                    size="large"
                    disabled={isSubmitting}
                    sx={{
                      py: 1.5,
                      borderRadius: 2,
                      fontWeight: 600,
                      fontSize: "1rem",
                      textTransform: "none",
                      boxShadow: 2,
                      "&:hover": {
                        boxShadow: 4,
                      },
                    }}
                  >
                    {isSubmitting ? "Signing in..." : t("login") || "Sign In"}
                  </Button>

                  {/* Divider */}
                  <Divider sx={{ my: 2 }}>
                    <Typography variant="body2" color="text.secondary">
                      Or continue with
                    </Typography>
                  </Divider>

                  {/* Social Login */}
                  <Grid container spacing={2}>
                    {[
                      { name: "Google", color: "#DB4437" },
                      { name: "GitHub", color: "#333" },
                      { name: "Microsoft", color: "#00A4EF" },
                    ].map((provider) => (
                      <Grid item xs={4} key={provider.name}>
                        <Button
                          fullWidth
                          variant="outlined"
                          size="medium"
                          sx={{
                            borderRadius: 2,
                            borderColor: "divider",
                            textTransform: "none",
                            color: "text.primary",
                            "&:hover": {
                              borderColor: "primary.main",
                              bgcolor: "action.hover",
                            },
                          }}
                          startIcon={
                            <Box
                              sx={{
                                width: 20,
                                height: 20,
                                borderRadius: "50%",
                                bgcolor: provider.color,
                              }}
                            />
                          }
                        >
                          {provider.name}
                        </Button>
                      </Grid>
                    ))}
                  </Grid>

                  {/* Sign up link */}
                  <Box sx={{ textAlign: "center", pt: 2 }}>
                    <Typography variant="body2" color="text.secondary">
                      Don't have an account?{" "}
                      <Link
                        href="#"
                        underline="hover"
                        sx={{
                          color: "primary.main",
                          fontWeight: 600,
                          "&:hover": {
                            color: "primary.dark",
                          },
                        }}
                      >
                        Sign up
                      </Link>
                    </Typography>
                  </Box>
                </Stack>
              </form>
            </CardContent>
          </Card>

          {/* Footer Links */}
          <Box
            sx={{
              mt: 4,
              display: "flex",
              justifyContent: "center",
              flexWrap: "wrap",
              gap: 2,
            }}
          >
            {["Terms of Service", "Privacy Policy", "Cookie Policy", "Contact"].map(
              (item) => (
                <Link
                  key={item}
                  href="#"
                  variant="body2"
                  color="text.secondary"
                  underline="hover"
                  sx={{
                    "&:hover": {
                      color: "primary.main",
                    },
                  }}
                >
                  {item}
                </Link>
              )
            )}
          </Box>
        </Grid>
      </Grid>
    </Container>
  );
}
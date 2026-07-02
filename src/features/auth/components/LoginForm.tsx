import { Box, Button, Paper, TextField, Typography } from "@mui/material";

const LoginForm = () => {
  return (
    <Paper
      elevation={3}
      sx={{
        width: 400,
        p: 4,
        borderRadius: 3,
      }}
    >
      <Typography
        variant="h4"
        sx={{
          mb: 3,
          textAlign: "center",
        }}
      >
        AI ATS
      </Typography>

      <TextField fullWidth label="Email" margin="normal" />

      <TextField fullWidth label="Password" type="password" margin="normal" />

      <Button fullWidth variant="contained" sx={{ mt: 3 }}>
        Login
      </Button>
    </Paper>
  );
};

export default LoginForm;

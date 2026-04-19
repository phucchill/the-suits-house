import React from 'react';
import { Container, TextField, Button, Typography, Paper, Box } from '@mui/material';
import { Link } from 'react-router-dom';

const LoginForm = () => {
  return (
    <Container maxWidth="xs" sx={{ mt: 10 }}>
      <Paper elevation={3} sx={{ p: 4 }}>
        <Typography variant="h5" align="center" sx={{ fontWeight: 'bold' }}>
          ĐĂNG NHẬP
        </Typography>
        <Box component="form" sx={{ mt: 2 }}>
          <TextField 
            fullWidth 
            label="Email" 
            variant="outlined" 
            margin="normal" 
          />
          <TextField 
            fullWidth 
            label="Mật khẩu" 
            type="password" 
            variant="outlined" 
            margin="normal" 
          />
          <Button 
            fullWidth 
            variant="contained" 
            sx={{ mt: 3, py: 1.5, bgcolor: '#000', '&:hover': { bgcolor: '#333' } }}
          >
            Vào nhà Suits
          </Button>
          <Typography align="center" sx={{ mt: 2, fontSize: '0.9rem' }}>
            Chưa có tài khoản? <Link to="/signup" style={{ color: '#1976d2' }}>Đăng ký ngay</Link>
          </Typography>
        </Box>
      </Paper>
    </Container>
  );
};

export default LoginForm;
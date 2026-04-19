import React from 'react';
import { Container, Typography, Paper, Avatar, Box } from '@mui/material';

const AccountPage = () => {
  return (
    <Container maxWidth="md" sx={{ mt: 4 }}>
      <Paper elevation={3} sx={{ p: 4, textAlign: 'center' }}>
        <Avatar sx={{ width: 100, height: 100, margin: '0 auto', bgcolor: '#1976d2' }}>U</Avatar>
        <Typography variant="h4" sx={{ mt: 2 }}>Thông tin tài khoản</Typography>
        <Box sx={{ mt: 3, textAlign: 'left' }}>
          <p><strong>Họ tên:</strong> Nguyễn Văn A</p>
          <p><strong>Email:</strong> user@example.com</p>
          <p><strong>Số điện thoại:</strong> 090xxxxxxx</p>
        </Box>
      </Paper>
    </Container>
  );
};

export default AccountPage;
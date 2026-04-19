import React from 'react';
import { Container, Typography, Divider, Box } from '@mui/material';

const PolicyPage = () => {
  return (
    <Container sx={{ mt: 4, mb: 10 }}>
      <Typography variant="h4" fontWeight="bold">CHÍNH SÁCH NHÀ SUITS</Typography>
      <Divider sx={{ my: 2 }} />
      <Box sx={{ lineHeight: 2 }}>
        <Typography variant="h6">1. Chính sách bảo hành</Typography>
        <Typography variant="body1" paragraph>
          Bảo hành trọn đời đường may và nút bấm cho tất cả sản phẩm.
        </Typography>
        <Typography variant="h6">2. Chính sách đổi trả</Typography>
        <Typography variant="body1">
          Hỗ trợ đổi size trong vòng 7 ngày kể từ khi nhận hàng.
        </Typography>
      </Box>
    </Container>
  );
};

export default PolicyPage;
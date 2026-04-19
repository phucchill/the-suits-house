import React from 'react';
import { Container, Typography, Divider } from '@mui/material';

const PolicyPage = () => {
  return (
    <Container sx={{ mt: 4, mb: 10 }}>
      <Typography variant="h4">Chính sách bảo hành trọn đời</Typography>
      <Divider sx={{ my: 2 }} />
      <Typography variant="body1" paragraph>
        The Suits House cam kết bảo hành đường may, nút bấm trọn đời cho tất cả sản phẩm suit may đo...
      </Typography>
    </Container>
  );
};

export default PolicyPage;
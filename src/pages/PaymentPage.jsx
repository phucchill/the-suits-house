import React from 'react';
import { Container, Typography, RadioGroup, FormControlLabel, Radio, Button, Box } from '@mui/material';

const PaymentPage = () => {
  return (
    <Container sx={{ mt: 4 }}>
      <Typography variant="h4">Thanh toán</Typography>
      <Box sx={{ mt: 3, p: 3, border: '1px solid #ccc' }}>
        <Typography variant="h6">Chọn phương thức:</Typography>
        <RadioGroup defaultValue="cod">
          <FormControlLabel value="cod" control={<Radio />} label="Thanh toán khi nhận hàng (COD)" />
          <FormControlLabel value="bank" control={<Radio />} label="Chuyển khoản ngân hàng" />
        </RadioGroup>
        <Button variant="contained" fullWidth sx={{ mt: 4, bgcolor: 'gold', color: '#000' }}>Xác nhận đơn hàng</Button>
      </Box>
    </Container>
  );
};

export default PaymentPage;
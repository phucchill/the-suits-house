import React from 'react';
import { useParams } from 'react-router-dom';
import { Container, Grid, Typography, Button, Box } from '@mui/material';

const ProductDetailPage = () => {
  const { id } = useParams(); // Lấy ID từ URL

  return (
    <Container sx={{ mt: 5 }}>
      <Grid item xs={12} md={6}>
  <Typography variant="h3" sx={{ fontWeight: 'bold' }}>Tên bộ Suit Cao Cấp</Typography>
  <Typography variant="h4" color="error" sx={{ my: 2 }}>5.000.000đ</Typography>
  <Typography variant="body1" sx={{ color: '#555', lineHeight: 1.6 }}>
    Mô tả: Chất liệu vải wool cao cấp, thoáng mát, phong cách quý ông thượng lưu. 
    Đường may tỉ mỉ, form dáng chuẩn phong cách Italy.
  </Typography>

  {/* Cụm nút bấm */}
  <Box sx={{ mt: 4, display: 'flex', gap: 2 }}>
    <Button 
      variant="outlined" 
      size="large" 
      sx={{ 
        flex: 1, 
        color: '#000', 
        borderColor: '#000',
        '&:hover': { borderColor: '#b08d57', color: '#b08d57' } 
      }}
    >
      Thêm vào giỏ hàng
    </Button>
    
    <Button 
      variant="contained" 
      size="large" 
      sx={{ 
        flex: 1, 
        bgcolor: '#b08d57', // Màu vàng đồng sang trọng
        '&:hover': { bgcolor: '#8e6f43' } 
      }}
      onClick={() => window.location.href = '/payment'} // Dẫn thẳng đến thanh toán
    >
      Mua ngay
    </Button>
  </Box>

  <Typography variant="caption" display="block" sx={{ mt: 2, color: '#888' }}>
    * Miễn phí chỉnh sửa số đo trọn đời tại cửa hàng.
  </Typography>
</Grid>
    </Container>
  );
};

export default ProductDetailPage;
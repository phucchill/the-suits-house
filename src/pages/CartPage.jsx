import React from 'react';
import { Container, Typography, Button, Table, TableBody, TableCell, TableHead, TableRow } from '@mui/material';
import { Link } from 'react-router-dom';

const CartPage = () => {
  return (
    <Container sx={{ mt: 4 }}>
      <Typography variant="h4" gutterBottom>Giỏ hàng của bạn</Typography>
      <Table>
        <TableHead>
          <TableRow>
            <TableCell>Sản phẩm</TableCell>
            <TableCell align="right">Đơn giá</TableCell>
            <TableCell align="right">Thao tác</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {/* Chỗ này sau này sẽ map từ State giỏ hàng */}
          <TableRow>
            <TableCell>Chưa có sản phẩm nào trong giỏ hàng</TableCell>
            <TableCell />
            <TableCell align="right">
              <Button component={Link} to="/products" variant="contained">Mua sắm ngay</Button>
            </TableCell>
          </TableRow>
        </TableBody>
      </Table>
    </Container>
  );
};

export default CartPage;
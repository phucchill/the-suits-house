import React from 'react';
import { Container, Typography, Grid, Card, CardContent, CardMedia, CardActionArea, Divider } from '@mui/material';
import { useNavigate } from 'react-router-dom';

// Dữ liệu mẫu (Sau này bạn có thể chuyển cái này vào file data.js)
const newsData = [
  {
    id: 1,
    title: "Cách chọn Suit cho quý ông lịch lãm",
    summary: "Lựa chọn một bộ Suit vừa vặn không chỉ là câu chuyện về số đo, mà còn là phong cách sống...",
    image: "https://images.unsplash.com/photo-1594932224456-806936a066e2?q=80&w=500",
    date: "10/04/2026"
  },
  {
    id: 2,
    title: "Sứ mệnh đưa may mặc Việt ra thế giới",
    summary: "The Suits House tự tin đưa thương hiệu Việt lọt top bản đồ thời trang thế giới trong 5 năm tới...",
    image: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?q=80&w=500",
    date: "12/04/2026"
  },
  {
    id: 3,
    title: "Dịch vụ may đo siêu tốc 6 tiếng tại nhà Suits",
    summary: "Trải nghiệm quy trình may đo truyền thống kết hợp công nghệ hiện đại chỉ trong vòng 6 tiếng...",
    image: "https://images.unsplash.com/photo-1441998853504-139314a07b0c?q=80&w=500",
    date: "14/04/2026"
  }
];

const NewsPage = () => {
  const navigate = useNavigate();

  return (
    <Container sx={{ mt: 5, mb: 10 }}>
      <Typography variant="h3" align="center" fontWeight="bold" gutterBottom>
        TIN TỨC & SỰ KIỆN
      </Typography>
      <Typography variant="body1" align="center" color="text.secondary" sx={{ mb: 5 }}>
        Cập nhật những xu hướng thời trang và câu chuyện thương hiệu mới nhất từ The Suits House.
      </Typography>
      <Divider sx={{ mb: 5 }} />

      <Grid container spacing={4}>
        {newsData.map((item) => (
          <Grid item xs={12} sm={6} md={4} key={item.id}>
            <Card 
              sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}
              onClick={() => navigate(`/news/${item.id}`)}
            >
              <CardActionArea>
                <CardMedia
                  component="img"
                  height="200"
                  image={item.image}
                  alt={item.title}
                />
                <CardContent>
                  <Typography variant="caption" color="text.secondary">
                    {item.date}
                  </Typography>
                  <Typography gutterBottom variant="h5" component="div" sx={{ mt: 1, fontWeight: 'bold' }}>
                    {item.title}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {item.summary}
                  </Typography>
                </CardContent>
              </CardActionArea>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Container>
  );
};

export default NewsPage;